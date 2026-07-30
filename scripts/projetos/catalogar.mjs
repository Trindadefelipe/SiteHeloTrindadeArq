import { createHash } from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, "../..");
const publicDir = path.join(repoRoot, "public");
const localSourceRoot = path.join(repoRoot, "assets-source", "projetos");
const legacySourceRoot = path.join(publicDir, "images", "projetos");
const sourceRoot = existsSync(localSourceRoot) ? localSourceRoot : legacySourceRoot;
const contentPath = path.join(repoRoot, "content", "projetos.json");
const docsDir = path.join(repoRoot, "docs", "projetos");
const sheetsDir = path.join(docsDir, "pranchas");
const generatedDataPath = path.join(
  repoRoot,
  "src",
  "data",
  "projetos.fontes.generated.ts"
);

const natural = new Intl.Collator("pt-BR", {
  numeric: true,
  sensitivity: "base",
});

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function assertInsideRepo(target) {
  const relative = path.relative(repoRoot, target);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Caminho fora do repositório: ${target}`);
  }
}

function normalizeRelative(value) {
  return value.split("/").join(path.sep);
}

function toPosix(value) {
  return value.split(path.sep).join("/");
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function truncate(value, limit) {
  return value.length <= limit ? value : `${value.slice(0, limit - 1)}…`;
}

async function listImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listImages(absolute)));
    } else if (entry.isFile() && imageExtensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(absolute);
    }
  }

  return files.sort((a, b) => natural.compare(a, b));
}

async function sha256(filePath) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    const stream = createReadStream(filePath);
    stream.on("error", reject);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
  });
}

async function inspectImage(filePath, index, projectId) {
  const [metadata, fileStat, hash] = await Promise.all([
    sharp(filePath, { failOn: "none" }).metadata(),
    stat(filePath),
    sha256(filePath),
  ]);

  const shouldSwap = metadata.orientation >= 5 && metadata.orientation <= 8;
  const width = shouldSwap ? metadata.height : metadata.width;
  const height = shouldSwap ? metadata.width : metadata.height;

  if (!width || !height) {
    throw new Error(`Não foi possível identificar as dimensões: ${filePath}`);
  }

  return {
    indice: index + 1,
    assetId: `${projectId}-${String(index + 1).padStart(3, "0")}`,
    arquivo: path.basename(filePath),
    caminhoFonte: toPosix(path.relative(repoRoot, filePath)),
    largura: width,
    altura: height,
    proporcao: Number((width / height).toFixed(4)),
    bytes: fileStat.size,
    sha256: hash,
    _absolute: filePath,
  };
}

async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const current = cursor;
      cursor += 1;
      results[current] = await mapper(items[current], current);
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function createThumbnail(image) {
  return sharp(image._absolute, { failOn: "none" })
    .rotate()
    .resize({
      width: 286,
      height: 174,
      fit: "contain",
      background: "#eee9e4",
      withoutEnlargement: true,
    })
    .jpeg({ quality: 72, chromaSubsampling: "4:2:0" })
    .toBuffer();
}

async function createContactSheets(project, images) {
  const columns = 4;
  const rows = 4;
  const perPage = columns * rows;
  const cellWidth = 320;
  const cellHeight = 230;
  const headerHeight = 84;
  const canvasWidth = columns * cellWidth;
  const canvasHeight = headerHeight + rows * cellHeight;
  const pages = [];

  for (let start = 0; start < images.length; start += perPage) {
    const pageImages = images.slice(start, start + perPage);
    const pageNumber = Math.floor(start / perPage) + 1;
    const thumbs = await mapLimit(pageImages, 3, createThumbnail);
    const composites = [];

    const header = Buffer.from(`
      <svg width="${canvasWidth}" height="${headerHeight}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#2c2721"/>
        <text x="28" y="38" fill="#f7f3f0" font-family="Arial, sans-serif" font-size="22">${escapeXml(project.nome)}</text>
        <text x="28" y="65" fill="#aaa199" font-family="Arial, sans-serif" font-size="14">${escapeXml(project.id)} · página ${pageNumber} · ${images.length} fotos</text>
      </svg>
    `);
    composites.push({ input: header, left: 0, top: 0 });

    for (let i = 0; i < pageImages.length; i += 1) {
      const image = pageImages[i];
      const column = i % columns;
      const row = Math.floor(i / columns);
      const left = column * cellWidth;
      const top = headerHeight + row * cellHeight;
      const selected = [];
      if (image.indice === project.capaIndice) selected.push("CAPA");
      if (image.indice === project.destaqueIndice) selected.push("DESTAQUE");
      const selection = selected.length ? ` · ${selected.join(" + ")}` : "";
      const label = `#${String(image.indice).padStart(3, "0")}${selection}`;
      const filename = truncate(image.arquivo, 38);

      composites.push({ input: thumbs[i], left: left + 17, top: top + 10 });
      composites.push({
        input: Buffer.from(`
          <svg width="${cellWidth}" height="46" xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#f7f3f0"/>
            <text x="17" y="18" fill="#21201f" font-family="Arial, sans-serif" font-size="13" font-weight="700">${escapeXml(label)}</text>
            <text x="17" y="37" fill="#6f675f" font-family="Arial, sans-serif" font-size="11">${escapeXml(filename)}</text>
          </svg>
        `),
        left,
        top: top + 184,
      });
    }

    const fileName = `${project.id}-${String(pageNumber).padStart(2, "0")}.jpg`;
    const outputPath = path.join(sheetsDir, fileName);
    assertInsideRepo(outputPath);

    await sharp({
      create: {
        width: canvasWidth,
        height: canvasHeight,
        channels: 3,
        background: "#f7f3f0",
      },
    })
      .composite(composites)
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(outputPath);

    pages.push(fileName);
  }

  return pages;
}

function validateCatalog(catalog) {
  if (!Array.isArray(catalog.projetos) || catalog.projetos.length === 0) {
    throw new Error("O catálogo não contém projetos.");
  }

  const ids = new Set();
  const categories = new Set(["arquitetonico", "comercial", "interiores"]);
  for (const project of catalog.projetos) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id)) {
      throw new Error(`Slug inválido: ${project.id}`);
    }
    if (ids.has(project.id)) {
      throw new Error(`Slug duplicado: ${project.id}`);
    }
    if (!categories.has(project.categoria)) {
      throw new Error(`Categoria inválida em ${project.id}: ${project.categoria}`);
    }
    ids.add(project.id);
  }
}

async function validateSourceDirectories(catalog) {
  const declared = new Set(
    catalog.projetos.map((project) =>
      path.resolve(sourceRoot, normalizeRelative(project.pastaFonte))
    )
  );
  const found = new Set();
  const categoryEntries = await readdir(sourceRoot, { withFileTypes: true });

  for (const category of categoryEntries.filter((entry) => entry.isDirectory())) {
    const categoryPath = path.join(sourceRoot, category.name);
    const projectEntries = await readdir(categoryPath, { withFileTypes: true });
    for (const project of projectEntries.filter((entry) => entry.isDirectory())) {
      found.add(path.resolve(categoryPath, project.name));
    }
  }

  const undeclared = [...found].filter((directory) => !declared.has(directory));
  const missing = [...declared].filter((directory) => !found.has(directory));
  if (undeclared.length || missing.length) {
    const details = [
      ...undeclared.map((directory) => `Pasta sem cadastro: ${directory}`),
      ...missing.map((directory) => `Cadastro sem pasta: ${directory}`),
    ];
    throw new Error(details.join("\n"));
  }
}

function createGeneratedTs(inventory) {
  const publicData = Object.fromEntries(
    inventory.projetos.map((project) => [
      project.id,
      project.imagens.map((image) => ({
        assetId: image.assetId,
        arquivo: image.arquivo,
        caminhoFonte: image.caminhoFonte,
        largura: image.largura,
        altura: image.altura,
        bytes: image.bytes,
      })),
    ])
  );

  return `// Arquivo gerado por scripts/projetos/catalogar.mjs. Não edite manualmente.\n\nexport interface ImagemProjetoFonte {\n  assetId: string;\n  arquivo: string;\n  caminhoFonte: string;\n  largura: number;\n  altura: number;\n  bytes: number;\n}\n\nexport const fontesPorProjeto: Record<string, readonly ImagemProjetoFonte[]> = ${JSON.stringify(publicData, null, 2)};\n`;
}

function createUrlMapMarkdown(catalog) {
  const lines = [
    "# Mapa de URLs do portfólio",
    "",
    "> Mapeamento da Etapa 1. As ações de redirect/gone serão implementadas no `.htaccess` depois da aprovação.",
    "",
    "## URLs ativas",
    "",
    "| Projeto | URL nova | Pasta-fonte |",
    "|---|---|---|",
  ];

  for (const project of catalog.projetos) {
    lines.push(
      `| ${project.nome} | \`/portfolio/${project.id}/\` | \`${project.pastaFonte}\` |`
    );
  }

  lines.push(
    "",
    "## URLs antigas removidas ou substituídas",
    "",
    "| URL antiga | Ação proposta | Destino |",
    "|---|---|---|"
  );

  for (const item of catalog.urlsRemovidas) {
    const destination = item.substituto
      ? `\`/portfolio/${item.substituto}/\``
      : "Sem substituto equivalente";
    lines.push(
      `| \`/portfolio/${item.slug}/\` | \`${item.acao}\` | ${destination} |`
    );
  }

  return `${lines.join("\n")}\n`;
}

function createPendingMarkdown(catalog, inventory) {
  const lines = [
    "# Pendências editoriais dos projetos",
    "",
    "> Capas e destaques são propostas provisórias. Edite `content/projetos.json` e execute `npm run catalog:projects` após a aprovação.",
    "",
    "| Projeto | Conteúdo | Capa | Destaque | Dados faltantes |",
    "|---|---|---:|---:|---|",
  ];

  for (const project of catalog.projetos) {
    const inventoryProject = inventory.projetos.find((item) => item.id === project.id);
    const missing = [];
    if (!project.descricao) missing.push("descrição");
    if (!project.localizacao) missing.push("localização");
    if (!project.metragem) missing.push("metragem");
    if (!project.ano) missing.push("ano");
    lines.push(
      `| ${project.nome} | \`${project.statusConteudo}\` | #${String(project.capaIndice).padStart(3, "0")} | #${String(project.destaqueIndice).padStart(3, "0")} | ${missing.join(", ") || "nenhum"} |`
    );

    if (!inventoryProject) {
      throw new Error(`Projeto ausente no inventário: ${project.id}`);
    }
  }

  lines.push(
    "",
    "## Aprovações necessárias",
    "",
    "- Nome público de cada projeto.",
    "- Foto de capa e foto de destaque.",
    "- Ordem das galerias, caso a ordem alfabética das fontes não seja a desejada.",
    "- Descrições e dados técnicos marcados como ausentes.",
    "- Destino da URL antiga `/portfolio/le-reve/`.",
    "- Tratamento das cinco URLs sem projeto substituto."
  );

  return `${lines.join("\n")}\n`;
}

async function main() {
  assertInsideRepo(contentPath);
  assertInsideRepo(docsDir);
  assertInsideRepo(sheetsDir);
  assertInsideRepo(generatedDataPath);

  const catalog = JSON.parse(await readFile(contentPath, "utf8"));
  validateCatalog(catalog);
  await validateSourceDirectories(catalog);
  await mkdir(sheetsDir, { recursive: true });

  const inventory = {
    geradoEm: new Date().toISOString(),
    versaoCatalogo: catalog.versao,
    totalProjetos: 0,
    totalImagens: 0,
    totalBytes: 0,
    projetos: [],
    urlsRemovidas: catalog.urlsRemovidas,
  };
  const markdown = [
    "# Pranchas de contato dos projetos",
    "",
    "> Geradas automaticamente. Os marcadores de capa e destaque são provisórios até aprovação.",
    "",
  ];

  for (const project of catalog.projetos) {
    const sourceDir = path.join(sourceRoot, normalizeRelative(project.pastaFonte));
    assertInsideRepo(sourceDir);
    const files = await listImages(sourceDir);
    if (files.length === 0) {
      throw new Error(`Nenhuma imagem encontrada em ${project.pastaFonte}`);
    }

    const images = await mapLimit(files, 3, (file, index) =>
      inspectImage(file, index, project.id)
    );
    if (project.capaIndice < 1 || project.capaIndice > images.length) {
      throw new Error(`capaIndice inválido em ${project.id}`);
    }
    if (project.destaqueIndice < 1 || project.destaqueIndice > images.length) {
      throw new Error(`destaqueIndice inválido em ${project.id}`);
    }

    const pages = await createContactSheets(project, images);
    const totalBytes = images.reduce((sum, image) => sum + image.bytes, 0);
    inventory.totalImagens += images.length;
    inventory.totalBytes += totalBytes;
    inventory.projetos.push({
      id: project.id,
      nome: project.nome,
      categoria: project.categoria,
      pastaFonte: project.pastaFonte,
      statusConteudo: project.statusConteudo,
      capaIndice: project.capaIndice,
      destaqueIndice: project.destaqueIndice,
      totalImagens: images.length,
      totalBytes,
      pranchas: pages,
      imagens: images.map(({ _absolute, ...image }) => image),
    });

    markdown.push(
      `## ${project.nome}`,
      "",
      `- Slug: \`${project.id}\``,
      `- Categoria: \`${project.categoria}\``,
      `- Fotos: ${images.length}`,
      `- Capa provisória: #${String(project.capaIndice).padStart(3, "0")} — ${images[project.capaIndice - 1].arquivo}`,
      `- Destaque provisório: #${String(project.destaqueIndice).padStart(3, "0")} — ${images[project.destaqueIndice - 1].arquivo}`,
      `- Conteúdo: \`${project.statusConteudo}\``,
      ""
    );
    for (const page of pages) {
      markdown.push(`![Prancha ${project.nome}](./pranchas/${page})`, "");
    }
  }

  inventory.totalProjetos = inventory.projetos.length;

  await Promise.all([
    writeFile(
      path.join(docsDir, "inventario.json"),
      `${JSON.stringify(inventory, null, 2)}\n`,
      "utf8"
    ),
    writeFile(
      path.join(docsDir, "PRANCHAS-CONTATO.md"),
      `${markdown.join("\n").trimEnd()}\n`,
      "utf8"
    ),
    writeFile(
      path.join(docsDir, "MAPA-URLS.md"),
      createUrlMapMarkdown(catalog),
      "utf8"
    ),
    writeFile(
      path.join(docsDir, "PENDENCIAS-CONTEUDO.md"),
      createPendingMarkdown(catalog, inventory),
      "utf8"
    ),
    writeFile(generatedDataPath, createGeneratedTs(inventory), "utf8"),
  ]);

  const megabytes = inventory.totalBytes / 1024 / 1024;
  console.log(
    `Catálogo concluído: ${inventory.totalProjetos} projetos, ${inventory.totalImagens} imagens, ${megabytes.toFixed(1)} MB.`
  );
  console.log(`Pranchas: ${sheetsDir}`);
  console.log(`Inventário: ${path.join(docsDir, "inventario.json")}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
