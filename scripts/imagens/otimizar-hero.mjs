import { mkdir, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../..");
const sourceRoot = path.join(repoRoot, "assets-source", "hero");
const imagesRoot = path.join(repoRoot, "public", "images");
const outputRoot = path.join(imagesRoot, "hero");
const temporaryRoot = path.join(imagesRoot, "hero.__gerando");
const manifestPath = path.join(repoRoot, "src", "data", "hero.imagens.generated.ts");
const widths = [480, 960, 1600, 2200];
const natural = new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" });

function assertInside(parent, target, label) {
  const relative = path.relative(parent, target);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`${label} fora do local permitido: ${target}`);
  }
}

async function encode(file, baseName, width, format) {
  const filename = `${baseName}-${width}.${format}`;
  const pipeline = sharp(file, { failOn: "none" })
    .rotate()
    .resize({ width, withoutEnlargement: true });
  const info = format === "avif"
    ? await pipeline.avif({ quality: 50, effort: 4 }).toFile(path.join(temporaryRoot, filename))
    : await pipeline.webp({ quality: 80, effort: 4, smartSubsample: true }).toFile(path.join(temporaryRoot, filename));
  return {
    src: `/images/hero/${filename}`,
    largura: info.width,
    altura: info.height,
    bytes: info.size,
  };
}

function createManifest(images) {
  return `// Arquivo gerado por scripts/imagens/otimizar-hero.mjs. Nao edite manualmente.\n\nexport const heroImages = ${JSON.stringify(images, null, 2)} as const;\n`;
}

async function main() {
  assertInside(repoRoot, sourceRoot, "Fontes do hero");
  assertInside(imagesRoot, outputRoot, "Saida do hero");
  assertInside(imagesRoot, temporaryRoot, "Saida temporaria do hero");
  assertInside(repoRoot, manifestPath, "Manifesto do hero");

  const files = (await readdir(sourceRoot, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && /\.(jpe?g|png|webp)$/i.test(entry.name))
    .map((entry) => path.join(sourceRoot, entry.name))
    .sort((a, b) => natural.compare(a, b));
  if (!files.length) throw new Error("Nenhuma fonte encontrada para o hero.");

  await rm(temporaryRoot, { recursive: true, force: true });
  await mkdir(temporaryRoot, { recursive: true });

  try {
    const images = [];
    let sourceBytes = 0;
    for (const [index, file] of files.entries()) {
      const metadata = await sharp(file, { failOn: "none" }).metadata();
      if (!metadata.width) throw new Error(`Largura invalida: ${file}`);
      sourceBytes += (await stat(file)).size;
      const targets = [...new Set([
        ...widths.filter((width) => width < metadata.width),
        Math.min(metadata.width, widths.at(-1)),
      ])];
      const baseName = `hero-${index + 1}`;
      const webp = [];
      const avif = [];
      for (const width of targets) {
        const [webpVariant, avifVariant] = await Promise.all([
          encode(file, baseName, width, "webp"),
          encode(file, baseName, width, "avif"),
        ]);
        webp.push(webpVariant);
        avif.push(avifVariant);
      }
      images.push({ id: baseName, webp, avif });
      console.log(`[${index + 1}/${files.length}] ${path.basename(file)}`);
    }

    const outputFiles = await readdir(temporaryRoot);
    const outputBytes = (await Promise.all(outputFiles.map(async (file) =>
      (await stat(path.join(temporaryRoot, file))).size
    ))).reduce((sum, size) => sum + size, 0);

    await rm(outputRoot, { recursive: true, force: true });
    await rename(temporaryRoot, outputRoot);
    await writeFile(manifestPath, createManifest(images), "utf8");
    console.log(`Hero concluido: ${(sourceBytes / 1024 / 1024).toFixed(1)} MB -> ${(outputBytes / 1024 / 1024).toFixed(1)} MB em todas as variantes.`);
  } catch (error) {
    await rm(temporaryRoot, { recursive: true, force: true });
    throw error;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
