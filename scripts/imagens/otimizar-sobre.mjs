import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Gera as variantes da foto usada na seção Sobre e na página Equipe a partir
// de assets-source/sobre/HT-064.jpg (original local, fora do Git).
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../..");
const source = path.join(repoRoot, "assets-source", "sobre", "HT-064.jpg");
const outputDir = path.join(repoRoot, "public", "images", "sobre");
const widths = [480, 960, 1600];

await mkdir(outputDir, { recursive: true });

for (const width of widths) {
  const pipeline = () =>
    sharp(source, { failOn: "none" }).rotate().resize({ width, withoutEnlargement: true });
  const webp = await pipeline()
    .webp({ quality: 80, effort: 4, smartSubsample: true })
    .toFile(path.join(outputDir, `helo-trindade-${width}.webp`));
  const avif = await pipeline()
    .avif({ quality: 50, effort: 4 })
    .toFile(path.join(outputDir, `helo-trindade-${width}.avif`));
  console.log(`${width}px: ${webp.width}x${webp.height}, webp ${(webp.size / 1024).toFixed(0)} KB, avif ${(avif.size / 1024).toFixed(0)} KB`);
}
