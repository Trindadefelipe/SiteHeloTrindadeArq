# Fontes locais de imagens

Esta pasta guarda os arquivos originais recebidos do cliente. Ela nao faz parte
do site publicado e `assets-source/projetos/` e ignorada pelo Git devido ao seu
tamanho.

Para gerar novamente as imagens usadas pelo site:

```bash
npm run optimize:projects
```

O comando cria as variantes WebP/AVIF em `public/images/projetos` e atualiza o
manifesto tecnico consumido pelos componentes. Mantenha um backup externo desta
pasta: os arquivos daqui sao as fontes de maior qualidade.
