# Fontes locais de imagens

Esta pasta guarda os arquivos originais recebidos do cliente. Ela nao faz parte
do site publicado e `assets-source/projetos/` e ignorada pelo Git devido ao seu
tamanho.

Para gerar novamente as imagens usadas pelo site:

```bash
npm run optimize:projects
npm run optimize:hero
```

Os comandos criam as variantes WebP/AVIF em `public/images` e atualizam os
manifestos tecnicos consumidos pelos componentes. Mantenha um backup externo
desta pasta: os arquivos daqui sao as fontes de maior qualidade.

As sete fontes do carrossel ficam em `assets-source/hero` e permanecem
versionadas; `npm run optimize:hero` recria suas variantes responsivas.
