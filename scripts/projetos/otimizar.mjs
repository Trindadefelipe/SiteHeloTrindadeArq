import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../..");
const sourceRoot = path.join(repoRoot, "assets-source", "projetos");
const publicImagesRoot = path.join(repoRoot, "public", "images");
const outputRoot = path.join(publicImagesRoot, "projetos");
const temporaryRoot = path.join(publicImagesRoot, "projetos.__gerando");
const catalogPath = path.join(repoRoot, "content", "projetos.json");
const manifestPath = path.join(repoRoot, "src", "data", "projetos.imagens.generated.ts");
const reportPath = path.join(repoRoot, "docs", "projetos", "otimizacao.json");

const responsiveWidths = [480, 960, 1600];
const natural = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function assertInside(parent, target, label) {
  const relative = path.relative(parent, target);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`${label} fora do local permitido: ${target}`);
  }
}

function normalizeRelative(value) {
  return value.split("/").join(path.sep);
}

async function listImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await listImages(absolute)));
    else if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) files.push(absolute);
  }
  return files.sort((a, b) => natural.compare(a, b));
}

async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await mapper(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function dimensionsAfterOrientation(metadata, file) {
  const swap = metadata.orientation >= 5 && metadata.orientation <= 8;
  const largura = swap ? metadata.height : metadata.width;
  const altura = swap ? metadata.width : metadata.height;
  if (!largura || !altura) throw new Error(`Dimensoes invalidas: ${file}`);
  return { largura, altura };
}

function publicUrl(slug, filename) {
  return `/images/projetos/${slug}/${filename}`;
}

async function encodeVariant(file, projectDir, slug, baseName, width, format) {
  const filename = `${baseName}-${width}.${format}`;
  const output = path.join(projectDir, filename);
  const pipeline = sharp(file, { failOn: "none" }).rotate().resize({
    width,
    withoutEnlargement: true,
  });
  const info = format === "avif"
    ? await pipeline.avif({ quality: 50, effort: 4 }).toFile(output)
    : await pipeline.webp({ quality: 80, effort: 4, smartSubsample: true }).toFile(output);
  return {
    src: publicUrl(slug, filename),
    largura: info.width,
    altura: info.height,
    bytes: info.size,
  };
}

async function optimizeImage(file, index, project, projectDir) {
  const metadata = await sharp(file, { failOn: "none" }).metadata();
  const sourceDimensions = dimensionsAfterOrientation(metadata, file);
  const sourceStat = await stat(file);
  const widths = [...new Set([
    ...responsiveWidths.filter((width) => width < sourceDimensions.largura),
    Math.min(sourceDimensions.largura, responsiveWidths.at(-1)),
  ])].sort((a, b) => a - b);
  const baseName = String(index + 1).padStart(3, "0");
  const webp = [];
  const avif = [];

  for (const width of widths) {
    const [webpVariant, avifVariant] = await Promise.all([
      encodeVariant(file, projectDir, project.id, baseName, width, "webp"),
      encodeVariant(file, projectDir, project.id, baseName, width, "avif"),
    ]);
    webp.push(webpVariant);
    avif.push(avifVariant);
  }

  const lightboxFilename = `${baseName}-lightbox.webp`;
  const lightboxInfo = await sharp(file, { failOn: "none" })
    .rotate()
    .resize({ width: 3200, height: 3200, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, effort: 4, smartSubsample: true })
    .toFile(path.join(projectDir, lightboxFilename));

  return {
    assetId: `${project.id}-${baseName}`,
    largura: sourceDimensions.largura,
    altura: sourceDimensions.altura,
    bytesFonte: sourceStat.size,
    webp,
    avif,
    lightbox: {
      src: publicUrl(project.id, lightboxFilename),
      largura: lightboxInfo.width,
      altura: lightboxInfo.height,
      bytes: lightboxInfo.size,
    },
  };
}

function createManifest(data) {
  const runtime = Object.fromEntries(data.map((project) => [
    project.id,
    project.imagens.map(({ bytesFonte, ...image }) => image),
  ]));
  return `// Arquivo gerado por scripts/projetos/otimizar.mjs. Nao edite manualmente.\n\nexport interface VarianteImagemProjeto {\n  src: string;\n  largura: number;\n  altura: number;\n  bytes: number;\n}\n\nexport interface ImagemProjetoOtimizada {\n  assetId: string;\n  largura: number;\n  altura: number;\n  webp: readonly VarianteImagemProjeto[];\n  avif: readonly VarianteImagemProjeto[];\n  lightbox: VarianteImagemProjeto;\n}\n\nexport const imagensPorProjeto: Record<string, readonly ImagemProjetoOtimizada[]> = ${JSON.stringify(runtime, null, 2)};\n`;
}

async function main() {
  assertInside(repoRoot, sourceRoot, "Pasta-fonte");
  assertInside(publicImagesRoot, outputRoot, "Saida");
  assertInside(publicImagesRoot, temporaryRoot, "Saida temporaria");
  assertInside(repoRoot, manifestPath, "Manifesto");
  assertInside(repoRoot, reportPath, "Relatorio");

  const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
  await rm(temporaryRoot, { recursive: true, force: true });
  await mkdir(temporaryRoot, { recursive: true });

  let processed = 0;
  const total = (await Promise.all(catalog.projetos.map(async (project) =>
    (await listImages(path.join(sourceRoot, normalizeRelative(project.pastaFonte)))).length
  ))).reduce((sum, count) => sum + count, 0);

  const projects = [];
  try {
    for (const project of catalog.projetos) {
      const sourceDir = path.join(sourceRoot, normalizeRelative(project.pastaFonte));
      assertInside(sourceRoot, sourceDir, `Fonte de ${project.id}`);
      const files = await listImages(sourceDir);
      if (!files.length) throw new Error(`Projeto sem imagens: ${project.id}`);
      if (project.capaIndice < 1 || project.capaIndice > files.length || project.destaqueIndice < 1 || project.destaqueIndice > files.length) {
        throw new Error(`Indice de capa/destaque invalido: ${project.id}`);
      }
      const projectDir = path.join(temporaryRoot, project.id);
      await mkdir(projectDir, { recursive: true });
      const imagens = await mapLimit(files, 2, async (file, index) => {
        const result = await optimizeImage(file, index, project, projectDir);
        processed += 1;
        if (processed % 10 === 0 || processed === total) console.log(`[${processed}/${total}] imagens processadas`);
        return result;
      });
      projects.push({ id: project.id, pastaFonte: project.pastaFonte, imagens });
    }

    const sourceBytes = projects.reduce((sum, project) => sum + project.imagens.reduce((subtotal, image) => subtotal + image.bytesFonte, 0), 0);
    const outputBytes = projects.reduce((sum, project) => sum + project.imagens.reduce((subtotal, image) => subtotal + image.lightbox.bytes + image.webp.reduce((n, variant) => n + variant.bytes, 0) + image.avif.reduce((n, variant) => n + variant.bytes, 0), 0), 0);
    const report = {
      geradoEm: new Date().toISOString(),
      largurasResponsivas: responsiveWidths,
      lightboxMaximo: 3200,
      totalProjetos: projects.length,
      totalImagens: processed,
      bytesFonte: sourceBytes,
      bytesPublicados: outputBytes,
      reducaoPercentual: Number(((1 - outputBytes / sourceBytes) * 100).toFixed(2)),
      projetos: projects.map((project) => ({
        id: project.id,
        totalImagens: project.imagens.length,
        bytesFonte: project.imagens.reduce((sum, image) => sum + image.bytesFonte, 0),
        bytesPublicados: project.imagens.reduce((sum, image) => sum + image.lightbox.bytes + image.webp.reduce((n, variant) => n + variant.bytes, 0) + image.avif.reduce((n, variant) => n + variant.bytes, 0), 0),
      })),
    };

    await rm(outputRoot, { recursive: true, force: true });
    await rename(temporaryRoot, outputRoot);
    await Promise.all([
      writeFile(manifestPath, createManifest(projects), "utf8"),
      writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8"),
    ]);
    console.log(`Otimizacao concluida: ${processed} imagens, ${(sourceBytes / 1024 / 1024).toFixed(1)} MB de fontes -> ${(outputBytes / 1024 / 1024).toFixed(1)} MB publicados (${report.reducaoPercentual}% de reducao).`);
  } catch (error) {
    await rm(temporaryRoot, { recursive: true, force: true });
    throw error;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
