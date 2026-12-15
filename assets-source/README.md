# Fontes locais de imagens

Esta pasta guarda os arquivos originais recebidos do cliente. Ela **não faz parte
do site publicado** e é inteira ignorada pelo Git (`/assets-source/` no
`.gitignore`) devido ao tamanho (~4 GB). Só este README é versionado.

**Mantenha um backup externo desta pasta:** os arquivos daqui são as fontes de
maior qualidade e não existem no repositório.

## Estrutura

```
assets-source/
├── projetos/
│   ├── PROJETOS ARQUITETÔNICO/<PROJETO ...>/   fotos 01, 02, 03...
│   ├── PROJETOS COMERCIAIS/<PROJETO ...>/
│   └── PROJETOS INTERIORES/<PROJETO ...>/
├── hero/            fontes do carrossel da Home: 01, 02, 03... (6 hoje)
├── sobre/           HT-064.jpg (foto da seção Sobre e da página Equipe)
├── arquivos/        zips e descartados (ex.: hero-descartados/)
└── atualizacao/     cópia da entrega anterior do cliente (backup)
```

**Ordem das fotos = ordem numérica do nome do arquivo** (ordenação natural:
`1, 2, 10` ou `01, 02, 10`). As lacunas na numeração são aceitas, e as
imagens publicadas são renumeradas em sequência (`001`, `002`...). Mantenha a
numeração em todas as pastas (projetos e hero).

## Fluxo para atualizar imagens

1. Coloque/ajuste as fotos na pasta de origem (nunca em `public/images`).
2. Projeto novo: cadastre em `content/projetos.json` (`id`, `nome`,
   `categoria`, `pastaFonte` igual à pasta daqui, `capaIndice`...).
3. Rode, na raiz do projeto:

```bash
npm run catalog:projects   # inventário, MAPA-URLS e pranchas de contato
npm run optimize:projects  # WebP/AVIF 480/960/1600 + lightbox 3200 px
npm run generate:og        # imagem de compartilhamento de cada projeto
npm run optimize:hero      # variantes do carrossel (480 a 2200 px)
npm run optimize:sobre     # foto da seção Sobre e da página Equipe
```

4. `npm run build` e `npm run validate:site` (veja `DEPLOY-HOSTINGER.md`).

Os comandos recriam as variantes em `public/images/projetos/` e
`public/images/hero/` e atualizam os manifestos
`src/data/*.imagens.generated.ts`. **Cada comando apaga e recria a própria
pasta de saída**, então nunca guarde originais lá. O `.gitignore` bloqueia
JPG/PNG nessas pastas.
