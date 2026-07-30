import { mkdir, readFile, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../..");
const catalogPath = path.join(repoRoot, "content", "projetos.json");
const projectsRoot = path.join(repoRoot, "public", "images", "projetos");
const imagesRoot = path.join(repoRoot, "public", "images");
const outputRoot = path.join(imagesRoot, "og", "projetos");
const temporaryRoot = path.join(imagesRoot, "og", "projetos.__gerando");

const categoryLabels = {
  arquitetonico: "ARQUITETURA RESIDENCIAL",
  comercial: "ARQUITETURA COMERCIAL",
  interiores: "ARQUITETURA DE INTERIORES",
};

function assertInside(parent, target, label) {
  const relative = path.relative(parent, target);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`${label} fora do local permitido: ${target}`);
  }
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function overlay(project) {
  const name = escapeXml(project.nome.toUpperCase());
  const category = categoryLabels[project.categoria] ?? "PROJETO AUTORAL";
  return Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="38%" stop-color="#211d19" stop-opacity="0"/>
          <stop offset="100%" stop-color="#211d19" stop-opacity="0.9"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#shade)"/>
      <text x="64" y="502" fill="#f3f0eb" font-family="Arial, sans-serif" font-size="50" font-weight="400" letter-spacing="2">${name}</text>
      <text x="66" y="558" fill="#f3f0eb" fill-opacity="0.82" font-family="Arial, sans-serif" font-size="19" letter-spacing="4">HELO TRINDADE ARQUITETURA · ${category}</text>
    </svg>
  `);
}

async function sourceFor(project) {
  const directory = path.join(projectsRoot, project.id);
  const prefix = String(project.destaqueIndice).padStart(3, "0");
  const files = await readdir(directory);
  const preferred = [
    `${prefix}-1600.webp`,
    `${prefix}-960.webp`,
    `${prefix}-lightbox.webp`,
  ];
  const filename = preferred.find((candidate) => files.includes(candidate));
  if (!filename) throw new Error(`Destaque não encontrado para ${project.id}.`);
  return path.join(directory, filename);
}

async function main() {
  assertInside(repoRoot, catalogPath, "Catálogo");
  assertInside(imagesRoot, outputRoot, "Saída OG");
  assertInside(imagesRoot, temporaryRoot, "Saída OG temporária");

  const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
  await rm(temporaryRoot, { recursive: true, force: true });
  await mkdir(temporaryRoot, { recursive: true });

  try {
    for (const [index, project] of catalog.projetos.entries()) {
      const source = await sourceFor(project);
      await sharp(source, { failOn: "none" })
        .rotate()
        .resize(1200, 630, { fit: "cover", position: "attention" })
        .composite([{ input: overlay(project) }])
        .jpeg({ quality: 86, chromaSubsampling: "4:4:4", mozjpeg: true })
        .toFile(path.join(temporaryRoot, `${project.id}.jpg`));
      console.log(`[${index + 1}/${catalog.projetos.length}] ${project.nome}`);
    }

    await rm(outputRoot, { recursive: true, force: true });
    await rename(temporaryRoot, outputRoot);
  } catch (error) {
    await rm(temporaryRoot, { recursive: true, force: true });
    throw error;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
