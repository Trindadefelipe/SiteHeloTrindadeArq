import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { createCanvas } from '@napi-rs/canvas';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const pdfPath = 'D:/_git/SiteHeloTrindadeArq/public/atualizacao/IDENTIDADE VISUAL/HELO_TRINDADE_ARQUIVOS.pdf';
const outputDir = 'D:/_git/SiteHeloTrindadeArq/public/images/logo';

async function renderPage(doc, pageNum, scale = 4.0) {
  const page = await doc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(viewport.width, viewport.height);
  const ctx = canvas.getContext('2d');
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas.toBuffer('image/png');
}

// Extrai canal alpha perfeito comparando com a cor de fundo sólida
async function makeTransparentAndCrop(buffer, targetTextColor = null) {
  const image = sharp(buffer);
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];

  let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
  const out = Buffer.alloc(info.width * info.height * 4);

  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const srcIdx = (y * info.width + x) * info.channels;
      const dstIdx = (y * info.width + x) * 4;

      const r = data[srcIdx];
      const g = data[srcIdx + 1];
      const b = data[srcIdx + 2];

      // Distância de cor do fundo
      const dist = Math.sqrt(
        Math.pow(r - bgR, 2) + Math.pow(g - bgG, 2) + Math.pow(b - bgB, 2)
      );

      // Limiar suave
      let alpha = 0;
      if (dist > 8) {
        alpha = Math.min(255, Math.round((dist / 60) * 255));
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }

      if (targetTextColor) {
        out[dstIdx] = targetTextColor[0];
        out[dstIdx + 1] = targetTextColor[1];
        out[dstIdx + 2] = targetTextColor[2];
      } else {
        out[dstIdx] = r;
        out[dstIdx + 1] = g;
        out[dstIdx + 2] = b;
      }
      out[dstIdx + 3] = alpha;
    }
  }

  // Adiciona pequena margem
  const pad = 20;
  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(info.width - cropX, (maxX - minX) + pad * 2);
  const cropH = Math.min(info.height - cropY, (maxY - minY) + pad * 2);

  return sharp(out, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    }
  })
  .extract({ left: cropX, top: cropY, width: cropW, height: cropH });
}

async function main() {
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const doc = await pdfjs.getDocument({ data }).promise;

  console.log('Extraindo logos H. TRINDADE...');

  // 1. Logo principal escuro (texto Café #2c2721) - Página 9
  const p9Buffer = await renderPage(doc, 9, 3.0);
  const escuroSharp = await makeTransparentAndCrop(p9Buffer, [44, 39, 33]);
  await escuroSharp.clone().resize(1488).png().toFile(path.join(outputDir, 'logo-principal-escuro.png'));
  await escuroSharp.clone().resize(297).webp({ quality: 90 }).toFile(path.join(outputDir, 'logo-principal-escuro-297.webp'));
  console.log('Gerado logo-principal-escuro');

  // 2. Logo principal claro (texto Algodão #f7f3f0) - Página 10
  const p10Buffer = await renderPage(doc, 10, 3.0);
  const claroSharp = await makeTransparentAndCrop(p10Buffer, [247, 243, 240]);
  await claroSharp.clone().resize(1488).png().toFile(path.join(outputDir, 'logo-principal-claro.png'));
  await claroSharp.clone().resize(297).webp({ quality: 90 }).toFile(path.join(outputDir, 'logo-principal-claro-297.webp'));
  console.log('Gerado logo-principal-claro');

  // 3. Logo principal fendi (texto Fendi #aaa199) - Página 11
  const p11Buffer = await renderPage(doc, 11, 3.0);
  const fendiSharp = await makeTransparentAndCrop(p11Buffer, [170, 161, 153]);
  await fendiSharp.clone().resize(1488).png().toFile(path.join(outputDir, 'logo-principal-fendi.png'));
  console.log('Gerado logo-principal-fendi');

  // 4. Logo principal marrom (#44342a) - Página 12
  const p12Buffer = await renderPage(doc, 12, 3.0);
  const marromSharp = await makeTransparentAndCrop(p12Buffer, [68, 52, 42]);
  await marromSharp.clone().resize(1488).png().toFile(path.join(outputDir, 'logo-principal-marrom.png'));
  console.log('Gerado logo-principal-marrom');

  // 5. Monograma H. escuro - Página 25
  const p25Buffer = await renderPage(doc, 25, 3.0);
  const monoEscuroSharp = await makeTransparentAndCrop(p25Buffer, [44, 39, 33]);
  await monoEscuroSharp.clone().resize(1000).png().toFile(path.join(outputDir, 'monograma-escuro.png'));
  console.log('Gerado monograma-escuro');

  // 6. Monograma H. claro - Página 26
  const p26Buffer = await renderPage(doc, 26, 3.0);
  const monoClaroSharp = await makeTransparentAndCrop(p26Buffer, [247, 243, 240]);
  await monoClaroSharp.clone().resize(1000).png().toFile(path.join(outputDir, 'monograma-claro.png'));
  console.log('Gerado monograma-claro');

  console.log('Logos H. TRINDADE atualizadas com sucesso!');
}

main().catch(console.error);
