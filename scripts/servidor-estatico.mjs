import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const outputRoot = path.join(repoRoot, "out");
const port = Number.parseInt(process.argv[2] ?? "4173", 10);

const mimeTypes = new Map([
  [".avif", "image/avif"],
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

const compressibleExtensions = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".svg",
  ".txt",
  ".xml",
]);

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded.replace(/^\/+/, "").split("/").join(path.sep);
  const candidate = path.resolve(outputRoot, relative || "index.html");
  const inside = path.relative(outputRoot, candidate);
  if (inside.startsWith("..") || path.isAbsolute(inside)) return null;
  return candidate;
}

async function resolveFile(urlPath) {
  const candidate = safePath(urlPath);
  if (!candidate) return null;
  try {
    const info = await stat(candidate);
    if (info.isDirectory()) return path.join(candidate, "index.html");
    return candidate;
  } catch {
    const segmentedPayload = /^(?<directory>__next\..+)\.__PAGE__\.txt$/.exec(
      path.basename(candidate)
    );
    if (segmentedPayload) {
      const payload = path.join(
        path.dirname(candidate),
        segmentedPayload.groups.directory,
        "__PAGE__.txt"
      );
      try {
        if ((await stat(payload)).isFile()) return payload;
      } catch {
        // Continua para a resolução comum/404.
      }
    }

    if (!path.extname(candidate)) {
      const index = path.join(candidate, "index.html");
      try {
        if ((await stat(index)).isFile()) return index;
      } catch {
        return null;
      }
    }
    return null;
  }
}

const server = createServer(async (request, response) => {
  const file = await resolveFile(request.url ?? "/");
  if (!file) {
    const notFound = path.join(outputRoot, "404.html");
    response.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    createReadStream(notFound).pipe(response);
    return;
  }

  const info = await stat(file);
  const extension = path.extname(file).toLowerCase();
  const acceptsGzip = /(?:^|,)\s*gzip\s*(?:,|$)/i.test(
    request.headers["accept-encoding"] ?? ""
  );
  const useGzip = acceptsGzip && compressibleExtensions.has(extension);
  const headers = {
    "Content-Type": mimeTypes.get(path.extname(file).toLowerCase()) ?? "application/octet-stream",
    "Cache-Control": "no-store",
    Vary: "Accept-Encoding",
  };
  if (useGzip) headers["Content-Encoding"] = "gzip";
  else headers["Content-Length"] = info.size;

  response.writeHead(200, headers);
  if (request.method === "HEAD") response.end();
  else if (useGzip) createReadStream(file).pipe(createGzip()).pipe(response);
  else createReadStream(file).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Site estático disponível em http://127.0.0.1:${port}`);
});
