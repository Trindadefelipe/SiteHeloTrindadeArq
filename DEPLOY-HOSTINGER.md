# Guia de Deploy — Hostinger (site estático)

O site é gerado como **HTML/CSS/JS estático** (Next.js `output: "export"`). Não
precisa de Node no servidor: basta subir arquivos para a hospedagem compartilhada
da Hostinger.

---

## 1. Pré-requisitos (na máquina, uma vez)

- **Node.js 18+** e **npm** instalados.
- Dependências do projeto: na raiz do projeto, rode `npm install`.

## 2. Antes de publicar: preencher as pendências

Abra **[ENTREGA-PENDENCIAS.md](ENTREGA-PENDENCIAS.md)** e preencha os itens
`[PREENCHER]` (telefone, e-mail, WhatsApp, endpoint do formulário, etc.). Quase
tudo fica no arquivo único **`src/config/site.ts`**. Blocos ainda pendentes ficam
automaticamente ocultos no site — não aparecem quebrados para o visitante.

## 3. Gerar o site

Se o formulário já estiver cadastrado no Formspree, crie `.env.local` a partir
de `.env.example` e preencha `NEXT_PUBLIC_FORMSPREE_ENDPOINT` antes do build.
Esse arquivo é local e não deve ser enviado ao Git nem à Hostinger.

Na raiz do projeto:

```bash
npm run build
npm run validate:site
```

Isso cria/atualiza a pasta **`out/`** com o site completo (HTML de cada página,
CSS, JS, imagens, `sitemap.xml`, `robots.txt`, `og-image.jpg`, favicon).
O segundo comando confere manifesto de imagens, links, rotas, redirects,
canonicals, JSON-LD, sitemap, formulário e arquivos essenciais de publicação.

Para revisar localmente exatamente o conteúdo de `out/`, execute:

```bash
npm run preview:static
```

e abra `http://127.0.0.1:4173`.

> Windows: se aparecer `EBUSY` ao limpar a pasta `out`, feche programas que possam
> estar lendo a pasta (antivírus/indexador/preview) e rode o build de novo.

## 4. Subir para a Hostinger

O destino é a pasta **`public_html`** do seu domínio. Suba **o conteúdo de dentro
de `out/`** (e não a pasta `out` em si) — ou seja, o `index.html` precisa ficar na
raiz de `public_html`.

### Opção A — hPanel › Gerenciador de Arquivos (mais simples)
1. Entre no **hPanel › Sites › Gerenciador de Arquivos** e abra `public_html`.
2. Apague os arquivos padrão da Hostinger (ex.: `default.php`, `index.html` de
   exemplo), se houver.
3. Na sua máquina, **compacte o conteúdo de `out/` em um `.zip`** (selecione os
   arquivos de dentro de `out`, não a pasta).
4. **Upload** do `.zip` para `public_html` e use **Extrair** (Extract) ali mesmo.
5. Apague o `.zip` depois de extrair.

### Opção B — FTP (bom para reenvios grandes/parciais)
1. No hPanel › **Arquivos › Contas FTP**, crie/veja as credenciais.
2. Conecte com **FileZilla** (host, usuário, senha, porta 21).
3. Arraste **todo o conteúdo de `out/`** para `public_html`.

## 5. Domínio, HTTPS e ajustes finais

- **Domínio:** aponte o domínio para a hospedagem (se comprou o domínio na própria
  Hostinger, já vem apontado). Confirme o domínio final em `src/config/site.ts`
  (`site.url`) **antes do build** — ele alimenta `sitemap.xml`, `robots.txt` e as
  tags OpenGraph.
- **SSL/HTTPS:** hPanel › **Segurança › SSL** — ative o certificado grátis e, em
  seguida, **force HTTPS** (redirecionar http→https).
- **Página 404, cache e compressão:** o projeto já inclui `public/.htaccess`.
  O build o envia para `out/`; confirme que o arquivo oculto também foi copiado
  para `public_html` durante o upload.
  As URLs internas já terminam em barra (`/sobre/`), então funcionam sem regras de
  rewrite.

## 6. Conferir depois de publicar

- Abra o domínio e navegue por: Home, Sobre, Equipe, Portfólio (com filtros
  Arquitetônico/Comercial/Interiores), uma página de projeto, Contato.
- Teste em celular (menu, formulário, WhatsApp).
- `https://SEU-DOMINIO/sitemap.xml` e `/robots.txt` devem abrir.
- Confirme que a Home e uma página de projeto possuem canonical e dados
  estruturados no [Rich Results Test](https://search.google.com/test/rich-results).
- Envie `/sitemap.xml` no Google Search Console e acompanhe a indexação.
- Cole a URL no **compartilhamento** do WhatsApp/Instagram/Facebook para ver o card
  (og:image). Se um card antigo aparecer, use o depurador do
  [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) para
  forçar releitura.

## 7. Atualizações futuras

Toda mudança de conteúdo/foto: edite → `npm run build` → `npm run validate:site`
→ suba o resultado de `out/`. Os nomes de arquivos de CSS/JS têm hash, então o
navegador do visitante não fica com versão velha em cache.

### Tamanho do `out/` e o que enviar

As fotos são otimizadas **antes** do build (veja `assets-source/README.md`). Hoje
o `out/` tem ~700 MB (~4.000 arquivos), dos quais ~690 MB são `out/images/`.
Como a pasta de imagens quase não muda, **não é preciso reenviá-la a cada
publicação**:

| O que mudou | O que enviar para `public_html` |
|---|---|
| Só textos, contatos, SEO, código | Tudo de `out/` **exceto** `images/` (HTML, `_next/`, `__next*`, `sitemap.xml`, `robots.txt`, `.htaccess`). Apague `_next/` antigo antes de extrair para não acumular lixo |
| Foto(s) de um projeto | O mesmo item acima **mais** só `images/projetos/<id>/` e `images/og/projetos/<id>.jpg` desse projeto (apague a pasta antiga antes) |
| Projeto novo | Itens acima + `images/projetos/<id>/` + `images/og/projetos/<id>.jpg` |
| Hero/carrossel | Itens acima + `images/hero/` inteira (apague a antiga antes) |
| Foto da seção Sobre/Equipe | Itens acima + `images/sobre/` |
| Primeira publicação ou troca geral | Tudo de `out/` (use .zip; ~700 MB, confira o limite de upload do hPanel — se estourar, envie por FTP ou em zips por pasta) |

Projetos removidos ou renomeados precisam de uma linha em `public/.htaccess`
(`Redirect 301` ou `Redirect gone`) e a pasta antiga em `images/projetos/` deve
ser apagada do servidor.

Dica: confirme o espaço em disco da hospedagem antes de subir; o site publicado
ocupa ~700 MB, e um .zip de 700 MB deixado no servidor dobra o uso até ser
apagado.

---

### Referência rápida
| Item | Onde |
|---|---|
| Textos, contatos, redes, formulário | `src/config/site.ts` |
| Projetos do portfólio | `content/projetos.json` + fotos originais em `assets-source/projetos/` (gera `public/images/projetos/<id>/`) |
| Carrossel da Home | `assets-source/hero/` (gera `public/images/hero/`) |
| Seção Sobre e página Equipe | `assets-source/sobre/HT-064.jpg` + `npm run optimize:sobre` (gera `public/images/sobre/`) |
| Textos da equipe | `src/data/equipe.ts` |
| Imagem de compartilhamento | `public/og-image.jpg` |
| Favicon | `src/app/icon.png` |
| Domínio (SEO/OG/sitemap) | `src/config/site.ts` → `site.url` |
