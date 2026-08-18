# Finalizações do Projeto — Site Helo Trindade Arquitetura

Lista de fechamento acordada em 18/08/2026. Cada item traz **o que muda**, **arquivos
tocados**, **como fazer** e **critério de aceite**. Os itens são independentes — dá para
executar em qualquer ordem, exceto onde indicado.

Base: commit `fb17281` (`main` limpo). Stack: Next 16 com `output: "export"` (site estático
para a Hostinger), Tailwind 4, imagens pré-processadas por scripts em `scripts/`.

**Legenda de status**
- 🟢 **Pronto para executar** — tudo que preciso já está no repositório
- 🟡 **Depende de decisão** — falta você confirmar um detalhe
- 🔴 **Depende de asset** — falta arquivo que o cliente ainda não enviou

---

## Resumo

| # | Item | Status | Esforço |
|---|------|--------|---------|
| 1 | Trocar logo **HeloTRINDADE** por **H.TRINDADE** em todo o site | 🟢 | Médio |
| 2 | Alinhar as fotos do Hero (slide 2 mostrando só céu) | 🟢 | Baixo |
| 3 | Home: deixar só "Arquitetura com alma." (remover os 3 pilares) | 🟢 | Baixo |
| 4 | Adicionar fotos da Equipe | 🔴 | Baixo (após fotos) |
| 5 | Reordenar filtros do Portfólio | 🟢 | Baixo |
| 6 | Clínica PM → **Clínica Makino** (nome + URL) | 🟢 | Médio |
| 7 | Sobre: remover "No que acreditamos", centralizar textos, tirar label | 🟡 | Baixo |
| 8 | Home: foto do casal no bloco "Projetos que refletem quem vive neles" | 🔴 | Baixo (após foto) |

---

## 1. Trocar as logos "HeloTRINDADE" por "H.TRINDADE" 🟢

### Situação atual

O site usa hoje o wordmark completo **HeloTRINDADE / ARQUITETURA**:

| Onde | Arquivo | Referência |
|------|---------|-----------|
| Header (topo, claro e escuro) | [Header.tsx:77](src/components/Header.tsx#L77) | `site.logos.principalEscuro` / `principalClaro` |
| Footer (bloco de marca) | [Footer.tsx:19](src/components/Footer.tsx#L19) | `site.logos.principalClaro` |
| JSON-LD `Organization.logo` | [seo.ts:81](src/lib/seo.ts#L81) | `site.logos.principalEscuro` |
| Imagem de compartilhamento (OG) | `public/og-image.jpg` | logo desenhada na arte |

Já estão corretos e **não precisam mudar**:
- **Favicon** `src/app/icon.png` (512×512) — já é o monograma **H.**
- **BrandPlaceholder** ([BrandPlaceholder.tsx:24](src/components/BrandPlaceholder.tsx#L24)) — já usa `monogramaClaro` (**H.**)

### Assets de origem

O lockup **H.TRINDADE / ARQUITETURA** existe no manual de marca, nas 4 cores, em
`img/Identidade visual/PNG _ SEM FUNDO/PNG _ SEM FUNDO/`:

| Arquivo | Cor | Uso |
|---------|-----|-----|
| `HELO_TRINDADE_ARQUIVOS-13.png` | Algodão (claro) | fundos escuros — hero, footer |
| `HELO_TRINDADE_ARQUIVOS-14.png` | Café (escuro) | fundos claros — header rolado |
| `HELO_TRINDADE_ARQUIVOS-15.png` | Fendi | usos secundários |
| `HELO_TRINDADE_ARQUIVOS-16.png` | Marrom | usos secundários |

Cada um é 4367×4369 com a logo centralizada em canvas transparente. Após `trim`, a arte
mede **2767×557 (proporção 4,97)** — contra 4,50 do wordmark antigo. Por isso o `width` no
`<Image>` muda de `297` para `328`, mantendo a mesma altura óptica (66) e o mesmo `h-7 md:h-8`.

### Passo 1 — gerar os arquivos

Salve como `scripts/imagens/gerar-logo-ht.mjs`:

```js
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const fonte = "img/Identidade visual/PNG _ SEM FUNDO/PNG _ SEM FUNDO";
const saida = "public/images/logo";

const variantes = [
  { arquivo: "HELO_TRINDADE_ARQUIVOS-13.png", nome: "logo-ht-claro" },   // algodão
  { arquivo: "HELO_TRINDADE_ARQUIVOS-14.png", nome: "logo-ht-escuro" },  // café
  { arquivo: "HELO_TRINDADE_ARQUIVOS-15.png", nome: "logo-ht-fendi" },
  { arquivo: "HELO_TRINDADE_ARQUIVOS-16.png", nome: "logo-ht-marrom" },
];

await mkdir(saida, { recursive: true });

for (const { arquivo, nome } of variantes) {
  // remove a margem transparente do canvas quadrado do manual
  const recortado = await sharp(path.join(fonte, arquivo)).trim({ threshold: 1 }).toBuffer();

  // PNG de referência em alta (fundo transparente)
  await sharp(recortado).resize({ width: 1640 }).png()
    .toFile(path.join(saida, `${nome}.png`));

  // WebP servido no Header/Footer — 328x66, mesma altura óptica da logo anterior
  await sharp(recortado).resize({ height: 66 }).webp({ quality: 90 })
    .toFile(path.join(saida, `${nome}-328.webp`));
}

console.log("Logos H.TRINDADE geradas em public/images/logo");
```

Rodar: `node scripts/imagens/gerar-logo-ht.mjs`

> A pasta `img/` é local (está no `.gitignore`). Se não estiver na máquina, os PNGs de
> origem precisam vir do Drive do cliente antes de rodar o script.

### Passo 2 — repontar a config

Em [src/config/site.ts](src/config/site.ts) (bloco `logos`). Mantendo os **mesmos nomes de
chave**, Header, Footer e JSON-LD passam a usar a logo nova sem tocar em mais nada:

```ts
logos: {
  // Lockup principal da marca: H.TRINDADE · ARQUITETURA
  principalClaro: "/images/logo/logo-ht-claro-328.webp",   // Algodão (fundo escuro)
  principalEscuro: "/images/logo/logo-ht-escuro-328.webp", // Café (fundo claro)
  principalFendi: "/images/logo/logo-ht-fendi.png",
  principalMarrom: "/images/logo/logo-ht-marrom.png",

  // Wordmark antigo "HeloTRINDADE" — mantido só como referência de marca
  legadoHeloClaro: "/images/logo/logo-principal-claro-297.webp",
  legadoHeloEscuro: "/images/logo/logo-principal-escuro-297.webp",

  monogramaClaro: "/images/logo/monograma-claro.png",
  monogramaEscuro: "/images/logo/monograma-escuro.png",
  monogramaFendi: "/images/logo/monograma-fendi.png",
  curtoClaro: "/images/logo/logo-curto-claro.png",
},
```

### Passo 3 — ajustar a largura nos dois componentes

[Header.tsx:79](src/components/Header.tsx#L79) e [Footer.tsx:21](src/components/Footer.tsx#L21):

```diff
-            width={297}
+            width={328}
             height={66}
```

### Passo 4 — refazer a imagem de compartilhamento

`public/og-image.jpg` (1200×630) tem a logo **HeloTRINDADE** desenhada na arte **e** a marca
d'água antiga "HELO TRINDADE arquitetura + interiores" no canto inferior esquerdo (vinda da
foto de fundo). Precisa ser refeita com o lockup H.TRINDADE, de preferência sobre uma foto
sem a marca d'água antiga. É arte, não código — pode ser feita no Figma/Illustrator e
substituída no mesmo caminho e nas mesmas dimensões.

### Critério de aceite
- Header mostra H.TRINDADE claro sobre o hero e escuro após rolar
- Footer mostra H.TRINDADE claro
- `npm run build` sem erro; o HTML gerado mostra `logo-ht-escuro` no JSON-LD
- Nenhuma referência a `logo-principal-*` sobrando fora das chaves `legado*`

---

## 2. Alinhar as fotos do Hero 🟢

### O problema

As 7 fotos do carrossel têm proporções bem diferentes:

```
hero-1  2200x1524  1.44
hero-2  2200x2155  1.02  <- quase quadrada
hero-3  2200x1467  1.50
hero-4  2200x1467  1.50
hero-5  2200x1467  1.50
hero-6  2200x1467  1.50
hero-7  2200x1237  1.78
```

O hero ocupa a viewport inteira (`.hero-viewport` = `100dvh`) e a imagem usa `object-cover`
com posição **centralizada**. Na **hero-2**, que é quase quadrada, o corte central no
desktop (≈16:9) descarta a parte de baixo e sobra uma faixa enorme de céu — a casa fica
espremida no rodapé e a marca d'água antiga aparece cortada no topo.

Confirmado por simulação de recorte a 1920×1080: com `50%` a casa ocupa só o terço inferior;
com `85%` ela fica bem enquadrada **e** a marca d'água antiga sai do quadro.

### A correção

Enquadramento por slide, sem mexer no arquivo gerado
`src/data/hero.imagens.generated.ts` (que é sobrescrito por `npm run optimize:hero`).

Em [src/sections/HeroCarousel.tsx](src/sections/HeroCarousel.tsx), logo abaixo de
`const slides = ...`:

```ts
/**
 * Enquadramento por slide. Sem isto, o object-cover centraliza e a hero-2
 * (quase quadrada, 1.02) mostra quase só céu no desktop.
 */
const enquadramento: Record<string, string> = {
  "hero-2": "object-[50%_85%]",
};
```

E no `<ResponsiveImage>` dos slides (≈linha 130):

```diff
             <ResponsiveImage
               imagem={slide.image}
               alt=""
               fill
-              className="object-cover"
+              className={`object-cover ${enquadramento[slide.image.id] ?? "object-center"}`}
               priority={index === 0}
               sizes="100vw"
             />
```

`slide.image.id` já existe no manifesto gerado (`"hero-1"`, `"hero-2"`, …), então o mapa
sobrevive a novas execuções do `optimize:hero` desde que a ordem dos arquivos em
`assets-source/hero/` não mude.

### Critério de aceite
- No desktop (≥1280px de largura), o slide 2 mostra a casa inteira, não uma faixa de céu
- No mobile nada muda (lá o corte é lateral, a altura já aparece inteira)
- Os outros 6 slides continuam centralizados

> **Ajuste fino:** se depois de ver no navegador quiser subir/descer mais, é só mudar o
> `85%`. Valores testados: `70%` ainda deixa céu demais, `100%` traz calçada demais.

---

## 3. Home: deixar só "Arquitetura com alma." 🟢

Hoje [src/sections/ValoresGrid.tsx](src/sections/ValoresGrid.tsx) tem o título + a grade de
3 pilares (Funcionalidade, Estética, Bem-Estar) com ícones. Fica só o bloco central:

```tsx
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";

export default function ValoresGrid() {
  return (
    <section className="defer-render bg-background px-6 py-16 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="text-3xl tracking-wide md:text-4xl lg:text-5xl">
            {site.slogan}
          </h2>
          <div className="mx-auto mt-5 h-px w-12 bg-accent" />
        </Reveal>
      </div>
    </section>
  );
}
```

### Limpeza que vem junto

Ao remover a grade, três coisas ficam órfãs — apagar para o build não acusar código morto:

| O quê | Onde |
|-------|------|
| `export const pilares` | [site.ts:185](src/config/site.ts#L185) |
| `FuncionalidadeIcon`, `EsteticaIcon`, `BemEstarIcon` | [icons.tsx:33-63](src/components/icons.tsx#L33) — não são usados em nenhum outro lugar |
| Import dos ícones e de `pilares` | topo do `ValoresGrid.tsx` |

### Decisão pequena

Removi também o eyebrow **"Nossa essência"** — você pediu "somente arquitetura com alma".
Se preferir manter, é só devolver a linha `<p className="eyebrow mb-3">Nossa essência</p>`.

### Critério de aceite
- Home mostra a frase "Arquitetura com alma." centralizada, com o fio dourado embaixo
- `npm run build` sem warning de import/variável não usada

---

## 4. Adicionar fotos da Equipe 🔴

### Situação

[src/data/equipe.ts](src/data/equipe.ts) tem 3 membros, todos com `foto` marcada como
`[PREENCHER]`. A página [equipe/page.tsx](src/app/equipe/page.tsx) já trata os dois casos:
quando a foto é placeholder mostra o `BrandPlaceholder` (monograma H. sobre fendi), quando
é um caminho real renderiza a foto. **Ou seja, o código já está pronto — falta o arquivo.**

`public/images/equipe/` existe e está vazia.

### O que pedir para o cliente

| Membro | Cargo no site | Arquivo esperado |
|--------|---------------|------------------|
| Helo Trindade | Direção Criativa e Arquitetura | `helo.webp` |
| Victor | Comercial e Gestão | `victor.webp` |
| Equipe Técnica | Detalhamento e Projeto Executivo | `equipe-tecnica.webp` |

**Especificação:** vertical **3:4** (a página usa `aspect-[3/4]`), mínimo 1200×1600,
enquadramento com folga em cima (o corte é `object-cover` centralizado), fundo neutro,
**sem a marca d'água antiga**.

### Depois que as fotos chegarem

1. Otimizar e salvar em `public/images/equipe/`:

```powershell
# a partir dos originais em uma pasta temporária
node -e "const s=require('sharp');['helo','victor','equipe-tecnica'].forEach(n=>s('origem/'+n+'.jpg').resize(1200,1600,{fit:'cover'}).webp({quality:82}).toFile('public/images/equipe/'+n+'.webp'))"
```

2. Trocar os `P(...)` em [src/data/equipe.ts](src/data/equipe.ts):

```diff
-    foto: P("retrato da Helo Trindade (vertical)"),
+    foto: "/images/equipe/helo.webp",
```

E remover o `import { P } from "@/config/site";` quando os três forem preenchidos.

> `next.config.ts` usa `images.unoptimized: true` (export estático), então o `<Image>` serve
> o arquivo como está — por isso as fotos precisam já vir dimensionadas.

### Critério de aceite
- Os 3 cards da página Equipe mostram foto real, sem o placeholder de marca
- Nenhuma foto esticada ou com corte cortando cabeça

---

## 5. Reordenar os filtros do Portfólio 🟢

Ordem atual: **Todos · Arquitetônico · Comercial · Interiores**
Ordem pedida: **Arquitetônico · Interiores · Comercial · Todos**

Em [src/data/projetos.ts:71](src/data/projetos.ts#L71):

```diff
 export const categoriasFiltro = [
-  { value: "todos", label: "Todos" },
   { value: "arquitetonico", label: "Arquitetônico" },
-  { value: "comercial", label: "Comercial" },
   { value: "interiores", label: "Interiores" },
+  { value: "comercial", label: "Comercial" },
+  { value: "todos", label: "Todos" },
 ] as const;
```

Só a ordem de exibição muda. O estado inicial em
[portfolio/page.tsx:11](src/app/portfolio/page.tsx#L11) continua `"todos"` — a página abre
mostrando todos os projetos, com o botão "Todos" ativo no fim da linha. É o comportamento
correto: se abrisse já filtrado por "Arquitetônico", o visitante veria menos trabalho na
primeira tela.

### Critério de aceite
- Barra de filtros na ordem Arquitetônico · Interiores · Comercial · Todos
- Ao abrir `/portfolio/`, todos os 15 projetos aparecem e "Todos" está sublinhado

---

## 6. Clínica PM → Clínica Makino (nome + URL) 🟢

Decisão: trocar **o nome exibido e o slug**. A URL passa de `/portfolio/clinica-pm/` para
`/portfolio/clinica-makino/`.

### ⚠️ Atenção: não dá para reprocessar pelos scripts

O caminho normal seria `npm run catalog:projects && npm run optimize:projects && npm run
generate:og`. **Isso não funciona hoje**: `assets-source/projetos/` não existe nesta máquina
(só `assets-source/hero/` e o `README.md`), e o `catalogar.mjs` cai no `legacySourceRoot`,
que aponta para a própria pasta de saída. As fotos originais estão em
`img/PROJETOS COMERCIAIS-.../PROJETO CLINICA PM/`, num layout diferente do que os scripts
esperam.

**A rota segura é renomear os artefatos já gerados.** O `id` do projeto é a única coisa que
amarra tudo: URL, pasta de imagens, nome da imagem de OG e sitemap todos derivam dele
([portfolio/[id]/page.tsx:35](src/app/portfolio/[id]/page.tsx#L35),
[sitemap.ts:28](src/app/sitemap.ts#L28)).

### Passo a passo

**1. Renomear pasta de imagens e a arte de OG**

```powershell
Rename-Item "public/images/projetos/clinica-pm" "clinica-makino"
Rename-Item "public/images/og/projetos/clinica-pm.jpg" "clinica-makino.jpg"
```

**2. Trocar o slug nos manifestos gerados** (157 ocorrências no primeiro, 27 no segundo):

```powershell
$alvos = @(
  "content/projetos.json",
  "src/data/projetos.imagens.generated.ts",
  "src/data/projetos.fontes.generated.ts"
)
foreach ($a in $alvos) {
  (Get-Content $a -Raw -Encoding utf8) -replace 'clinica-pm', 'clinica-makino' |
    Set-Content $a -NoNewline -Encoding utf8
}
```

O padrão `clinica-pm` (minúsculo, com hífen) não encosta em `"Clínica PM"` nem em
`PROJETO CLINICA PM` — esses são o passo 3.

**3. Trocar o nome exibido** em [content/projetos.json:124](content/projetos.json#L124):

```diff
-      "nome": "Clínica PM",
+      "nome": "Clínica Makino",
```

**Manter** `"pastaFonte": "PROJETOS COMERCIAIS/PROJETO CLINICA PM"` como está — ele aponta
para o nome real da pasta de origem no Drive. Se um dia a pasta for renomeada lá, aí sim o
campo acompanha.

**4. Redirect 301** — em `public/.htaccess`, junto dos que já existem:

```apache
# URLs do portfolio substituidas ou removidas na atualizacao de projetos.
Redirect 301 /portfolio/le-reve/ /portfolio/le-reve-jr/
Redirect 301 /portfolio/clinica-pm/ /portfolio/clinica-makino/
```

**5. (Opcional) Docs** — `docs/projetos/inventario.json` e `docs/MAPA-URLS.md` também citam
`clinica-pm`. São documentação interna, não afetam o site publicado; atualize por
consistência se quiser.

**6. Rebuild** — `npm run build` gera `/out` com a rota nova e o sitemap corrigido.

### Critério de aceite
- `/portfolio/clinica-makino/` abre com o título "Clínica Makino" e a galeria completa
- `/portfolio/clinica-pm/` redireciona 301 para a URL nova (testar no servidor — o redirect é do Apache)
- `out/sitemap.xml` lista `clinica-makino` e não lista `clinica-pm`
- Busca por `clinica-pm` em `src/`, `content/` e `public/` não retorna nada

---

## 7. Sobre: remover "No que acreditamos", centralizar e tirar o label 🟡

### 7a. Remover a seção inteira

Em [src/app/sobre/page.tsx:66-88](src/app/sobre/page.tsx#L66), apagar todo o bloco
`{/* Quem Somos */}` — título, Missão e Valores.

Isso torna duas coisas órfãs no mesmo arquivo (o build acusa):

```diff
-import { site, pendente } from "@/config/site";
+import { site } from "@/config/site";
```

```diff
-  // não expõe blocos ainda [PREENCHER] (ex.: Visão) ao visitante
-  const quemSomos = site.sobre.quemSomos.filter((b) => !pendente(b.texto));
```

`site.sobre.quemSomos` em [site.ts](src/config/site.ts) pode ficar — é conteúdo do manual de
marca e não custa nada. Uma consequência: a pendência `[PREENCHER: visão da marca]` deixa de
existir na prática, já que o único lugar que consumia esse texto era essa seção.

### 7b. Centralizar os textos remanescentes

A seção Bio é o texto corrido que sobra. Em
[sobre/page.tsx:47](src/app/sobre/page.tsx#L47):

```diff
-        <div className="mx-auto max-w-3xl">
+        <div className="mx-auto max-w-3xl text-center">
```

Isso centraliza os 3 parágrafos **e** o botão "Entrar em contato" (é `inline-flex`, então
obedece o `text-align` do pai). A seção "Entrevistas, Palestras e Eventos" já é centralizada.

> O bloco do topo (eyebrow + H1 + citação com a barra vertical) continua alinhado à
> esquerda, porque é um layout de 2 colunas ao lado da foto — centralizar ali quebra a
> composição. Me avisa se quiser centralizar esse também.

### 7c. "Remover label para foto" — preciso confirmar 🟡

Aqui fiquei em dúvida sobre o que é o "label". O `BrandPlaceholder` recebe uma prop `label`
(ex.: `"Retrato da arquiteta Helo Trindade (em breve)"`), mas ela **só vira `aria-label`** —
não aparece na tela, só é lida por leitor de tela.

**Leitura A — tirar a prop `label`** (o que vou fazer se você não disser nada):

```diff
             <BrandPlaceholder
               className="aspect-[3/4] w-full"
-              label="Retrato da arquiteta Helo Trindade (em breve)"
             />
```

Aplicado nos dois pontos da página: o retrato ([linha 35](src/app/sobre/page.tsx#L35)) e os
4 quadrados de eventos ([linha 98](src/app/sobre/page.tsx#L98)). O componente cai no padrão
`"Imagem em breve"`.

**Leitura B — você está vendo algum texto na tela que quer tirar.** Se for isso, me diz em
qual bloco aparece que eu ajusto. Suspeitas: o cargo abaixo do nome na página Equipe, ou a
categoria em cima do nome nos cards do portfólio.

### Critério de aceite
- Página Sobre: Hero → Bio (centralizada) → Eventos. Sem o bloco "No que acreditamos"
- Build sem warning de import/variável não usada

---

## 8. Home: foto do casal no bloco "Projetos que refletem quem vive neles" 🔴

### Situação

[src/sections/SobreResumo.tsx](src/sections/SobreResumo.tsx) é a seção da home com o título
`site.frases[0]` = **"Projetos que refletem quem vive neles."** À esquerda dele hoje há um
`BrandPlaceholder` (monograma H. sobre fendi) no lugar da foto.

### O que pedir

Foto do casal (Helo + Victor), **vertical 3:4**, mínimo 1200×1600, sem marca d'água antiga.

### Depois que a foto chegar

```powershell
node -e "require('sharp')('origem/casal.jpg').resize(1200,1600,{fit:'cover'}).webp({quality:82}).toFile('public/images/equipe/casal.webp')"
```

E em [SobreResumo.tsx:11-17](src/sections/SobreResumo.tsx#L11):

```diff
-          {/* Retrato da Helo — [PREENCHER] (placeholder de marca) */}
           <Reveal direction="left">
-            <BrandPlaceholder
-              className="aspect-[3/4] w-full"
-              label="Retrato da arquiteta Helo Trindade (em breve)"
-            />
+            <div className="relative aspect-[3/4] w-full overflow-hidden">
+              <Image
+                src="/images/equipe/casal.webp"
+                alt="Helo Trindade e Victor, à frente do escritório"
+                fill
+                className="object-cover"
+                sizes="(max-width: 768px) 100vw, 50vw"
+              />
+            </div>
           </Reveal>
```

Trocando o import: sai `BrandPlaceholder`, entra `import Image from "next/image";`.

### Critério de aceite
- Home mostra a foto do casal ao lado de "Projetos que refletem quem vive neles."
- Sem CLS: o `aspect-[3/4]` já reserva o espaço antes da foto carregar

---

## Assets pendentes do cliente

Consolidando os itens 4 e 8 numa lista só, para mandar de uma vez:

| # | Foto | Proporção | Mínimo | Destino |
|---|------|-----------|--------|---------|
| 1 | Helo Trindade (retrato) | 3:4 vertical | 1200×1600 | `public/images/equipe/helo.webp` |
| 2 | Victor (retrato) | 3:4 vertical | 1200×1600 | `public/images/equipe/victor.webp` |
| 3 | Equipe técnica | 3:4 vertical | 1200×1600 | `public/images/equipe/equipe-tecnica.webp` |
| 4 | Casal (Helo + Victor) | 3:4 vertical | 1200×1600 | `public/images/equipe/casal.webp` |
| 5 | Nova arte de OG com H.TRINDADE | 1200×630 | — | `public/og-image.jpg` |

Em todas: **sem a marca d'água antiga** "HELO TRINDADE arquitetura + interiores".

Continuam abertas as pendências de texto já mapeadas em
[ENTREGA-PENDENCIAS.md](ENTREGA-PENDENCIAS.md) e marcadas com `[PREENCHER]` em
`src/config/site.ts`: telefone, e-mail, WhatsApp, endpoint do Formspree e crédito de
desenvolvimento.

---

## Ponto de atenção: a marca d'água antiga nas fotos

Enquanto olhava o Hero e o portfólio, apareceu uma coisa que conversa direto com o item 1 e
que **não tem solução em código**:

Boa parte das fotos tem o **logo antigo** — "HELO TRINDADE / arquitetura + interiores", com
o selo quadrado — **queimado no pixel**:

- **Hero:** os 7 slides, em cantos diferentes, e às vezes cortado pela metade pelo `object-cover`
- **Portfólio:** as pastas de origem já vêm nomeadas "COM LOGO" / "LOGO HT" (Grand Palais, Lumini, Trianon, La Torre, Clínica J&R…)
- **OG image:** canto inferior esquerdo

Ou seja: mesmo depois de trocar a logo do header, do footer e do JSON-LD para H.TRINDADE, a
marca antiga continua aparecendo por cima das fotos. Três saídas, da melhor para a mais barata:

1. **Pedir ao fotógrafo os arquivos limpos** e reprocessar. É o certo, e resolve de vez.
2. **Recortar** para tirar a marca d'água onde ela está na borda. Funciona em parte das
   fotos (o ajuste do item 2, por acaso, já joga a marca da hero-2 para fora do quadro) e
   perde composição nas outras.
3. **Deixar como está** e aceitar a convivência das duas marcas por enquanto.

Isso é decisão de marca, não técnica — só quero que fique registrado antes do deploy.

---

## Fechamento

```powershell
npm run validate:site   # checagens do projeto
npm run build           # gera /out para a Hostinger
npm run preview:static  # serve /out localmente para conferir antes de subir
```

Conferir antes de subir:

- [ ] Header e Footer com H.TRINDADE, claro sobre o hero e escuro ao rolar
- [ ] Slide 2 do Hero mostrando a casa, não uma faixa de céu
- [ ] Home com "Arquitetura com alma." sozinha, sem os 3 pilares
- [ ] Filtros do portfólio: Arquitetônico · Interiores · Comercial · Todos
- [ ] `/portfolio/clinica-makino/` abrindo; `/portfolio/clinica-pm/` redirecionando
- [ ] Sobre sem "No que acreditamos", com a bio centralizada
- [ ] Fotos de equipe e do casal no lugar dos placeholders (quando chegarem)
- [ ] `out/sitemap.xml` com as URLs certas
- [ ] Deploy pelo roteiro de [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md)
