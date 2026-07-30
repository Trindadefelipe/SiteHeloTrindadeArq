import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "..");
const publicRoot = path.join(repoRoot, "public");
const outRoot = path.join(repoRoot, "out");
const siteUrl = "https://helotrindadearq.com.br";

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function filesRecursive(directory, extension) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesRecursive(absolute, extension)));
    else if (!extension || entry.name.endsWith(extension)) files.push(absolute);
  }
  return files;
}

function outputTarget(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (clean === "/") return path.join(outRoot, "index.html");
  const relative = clean.replace(/^\/+/, "").split("/").join(path.sep);
  return path.extname(relative)
    ? path.join(outRoot, relative)
    : path.join(outRoot, relative, "index.html");
}

function matchOne(content, expression) {
  return expression.exec(content)?.groups?.value ?? "";
}

async function validateManifests(errors) {
  const manifests = [
    path.join(repoRoot, "src", "data", "projetos.imagens.generated.ts"),
    path.join(repoRoot, "src", "data", "hero.imagens.generated.ts"),
  ];
  const urls = new Set();
  for (const manifest of manifests) {
    const content = await readFile(manifest, "utf8");
    for (const match of content.matchAll(/"src":\s*"(?<url>\/images\/[^"]+)"/g)) {
      urls.add(match.groups.url);
    }
  }

  for (const url of urls) {
    const file = path.join(publicRoot, ...url.replace(/^\/+/, "").split("/"));
    if (!(await exists(file)) || (await stat(file)).size === 0) {
      errors.push(`Imagem do manifesto ausente ou vazia: ${url}`);
    }
  }
  return urls.size;
}

async function validateProjects(errors) {
  const catalog = JSON.parse(
    await readFile(path.join(repoRoot, "content", "projetos.json"), "utf8")
  );
  const ids = catalog.projetos.map((project) => project.id);
  if (new Set(ids).size !== ids.length) errors.push("Há IDs de projeto duplicados.");

  for (const id of ids) {
    if (!(await exists(path.join(outRoot, "portfolio", id, "index.html")))) {
      errors.push(`Página de projeto ausente: ${id}`);
    }
    if (!(await exists(path.join(publicRoot, "images", "og", "projetos", `${id}.jpg`)))) {
      errors.push(`Card Open Graph ausente: ${id}`);
    }
  }

  const htaccess = await readFile(path.join(publicRoot, ".htaccess"), "utf8");
  for (const removed of catalog.urlsRemovidas) {
    const source = `/portfolio/${removed.slug}/`;
    const expected = removed.acao === "redirect"
      ? `Redirect 301 ${source} /portfolio/${removed.substituto}/`
      : `Redirect gone ${source}`;
    if (!htaccess.includes(expected)) errors.push(`Regra ausente no .htaccess: ${expected}`);
  }
  return ids.length;
}

async function validateOutput(errors) {
  const htmlFiles = await filesRecursive(outRoot, ".html");
  const missingLinks = new Set();
  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    for (const match of html.matchAll(/href=["'](?<url>\/[^"'#]*)/g)) {
      const url = match.groups.url;
      if (url.startsWith("//")) continue;
      if (!(await exists(outputTarget(url)))) missingLinks.add(url);
    }
  }
  for (const url of missingLinks) errors.push(`Link interno sem destino: ${url}`);

  const sitemap = await readFile(path.join(outRoot, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>(?<url>[^<]+)<\/loc>/g)]
    .map((match) => match.groups.url)
    .filter((url) => !url.includes("/images/"));
  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const htmlPath = outputTarget(pathname);
    if (!(await exists(htmlPath))) {
      errors.push(`URL do sitemap sem HTML: ${url}`);
      continue;
    }
    const html = await readFile(htmlPath, "utf8");
    const canonical = matchOne(
      html,
      /<link rel="canonical" href="(?<value>[^"]+)"/
    );
    const ogUrl = matchOne(
      html,
      /<meta property="og:url" content="(?<value>[^"]+)"/
    );
    if (canonical !== url) errors.push(`Canonical divergente: ${url} -> ${canonical}`);
    if (ogUrl !== canonical) errors.push(`og:url divergente: ${url} -> ${ogUrl}`);

    for (const match of html.matchAll(/<script type="application\/ld\+json">(?<json>.*?)<\/script>/g)) {
      try {
        JSON.parse(match.groups.json);
      } catch {
        errors.push(`JSON-LD inválido em ${url}`);
      }
    }
  }

  const privacy = await readFile(path.join(outRoot, "privacidade", "index.html"), "utf8");
  if (!privacy.includes('content="noindex, follow"')) {
    errors.push("Política provisória sem noindex.");
  }
  if (sitemap.includes(`${siteUrl}/privacidade/`)) {
    errors.push("Política provisória presente no sitemap.");
  }

  const contact = await readFile(path.join(outRoot, "contato", "index.html"), "utf8");
  for (const token of ["_gotcha", "consentimento_privacidade", "output=embed", "maps/search/?api=1"]) {
    if (!contact.includes(token)) errors.push(`Contato sem recurso esperado: ${token}`);
  }
  if (!(await exists(path.join(outRoot, ".htaccess")))) {
    errors.push(".htaccess não foi copiado para out/.");
  }

  return { html: htmlFiles.length, sitemap: urls.length };
}

async function main() {
  const errors = [];
  const [images, projects, output] = await Promise.all([
    validateManifests(errors),
    validateProjects(errors),
    validateOutput(errors),
  ]);

  const report = {
    status: errors.length ? "falhou" : "aprovado",
    projetos: projects,
    imagensManifestadas: images,
    paginasHtml: output.html,
    urlsNoSitemap: output.sitemap,
    erros: errors,
  };
  console.log(JSON.stringify(report, null, 2));
  if (errors.length) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
