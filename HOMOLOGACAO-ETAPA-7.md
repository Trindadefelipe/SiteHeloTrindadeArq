# Homologação — Etapa 7

Data: 30/07/2026

## Resultado

A versão estática final foi gerada e aprovada tecnicamente para homologação
com o cliente. A publicação não foi executada porque exige acesso à Hostinger,
backup do site atual, aprovação visual e os dados de contato ainda pendentes.

## Validações automatizadas

| Verificação | Resultado |
|---|---|
| Next.js / TypeScript | aprovado — 26 rotas geradas |
| Projetos publicados | 15 |
| Imagens no manifesto responsivo | 2.867 |
| Arquivos HTML verificados | 24 |
| URLs indexáveis no sitemap | 20 |
| Links internos e rotas removidas | aprovado |
| Redirects e respostas `410 Gone` | aprovado |
| Canonical, Open Graph e JSON-LD | aprovado |
| `robots.txt` e `sitemap.xml` | aprovado |
| Formulário, consentimento e honeypot | estrutura aprovada |
| Mapa e endereço | estrutura aprovada |
| `.htaccess` em `out/` | aprovado |
| Dependências de produção | zero vulnerabilidades conhecidas |

Comandos de reprodução:

```bash
npm run build
npm run validate:site
npm audit --omit=dev
npm run preview:static
```

## Lighthouse local

Medição feita sobre o export estático com compressão gzip equivalente à regra
de produção do `.htaccess`.

| Perfil | Performance | Acessibilidade | Boas práticas | SEO |
|---|---:|---:|---:|---:|
| Mobile | 82 | 100 | 100 | 100 |
| Desktop | 99 | 100 | 100 | 100 |

No mobile, o FCP ficou em 0,9 s, TBT em 30 ms e CLS em 0. O LCP sintético de
5,0 s foi atribuído ao texto do aviso de privacidade. Como o teste local não
reproduz a rede, o cache nem a infraestrutura do domínio, o Lighthouse e o
PageSpeed Insights devem ser repetidos após a publicação. O desempenho desktop
ficou em 99/100, com LCP de 0,9 s.

Também foram corrigidos durante a homologação:

- contraste do copyright do rodapé;
- hidratação tardia do aviso de privacidade;
- respostas 404 dos payloads de prefetch do Next.js 16;
- logos do header e rodapé, reduzidos de aproximadamente 39–48 KB para 6 KB
  em WebP, preservando os PNGs originais;
- atualização do Next.js e overrides restritos de PostCSS/Sharp.

O `npm audit` completo ainda propaga alertas de severidade alta em dependências
transitivas do ESLint. Elas são usadas apenas durante desenvolvimento, não são
incluídas no conteúdo estático de `out/`, e não foram forçadas para versões
incompatíveis. O critério de publicação é `npm audit --omit=dev`, atualmente
com zero vulnerabilidades.

## Aceite manual em homologação

Antes de publicar em produção:

1. revisar Home, Sobre, Equipe, Portfólio, os 15 projetos, Contato e
   Privacidade em celular e desktop;
2. testar navegação por teclado, zoom em 200%, menu móvel e lightbox;
3. confirmar textos, capas e ordem dos projetos com o cliente;
4. preencher telefone, e-mail, WhatsApp e endpoint Formspree;
5. enviar uma mensagem real e confirmar o recebimento no e-mail correto;
6. confirmar o marcador do mapa para a sala 1502;
7. aprovar a política de privacidade final.

## Publicação e monitoramento

1. gerar backup recuperável do conteúdo atual de `public_html`;
2. enviar o conteúdo de `out/`, incluindo o arquivo oculto `.htaccess`;
3. confirmar HTTPS, gzip, cache, redirects, formulário e mapa no domínio;
4. testar páginas inexistentes e acompanhar 404 no painel da hospedagem;
5. executar PageSpeed Insights mobile/desktop após o cache aquecer;
6. enviar `/sitemap.xml` ao Google Search Console e Bing Webmaster Tools;
7. acompanhar Core Web Vitals, indexação e mensagens do formulário.

Os dados ainda necessários estão centralizados em
[ENTREGA-PENDENCIAS.md](ENTREGA-PENDENCIAS.md), e o procedimento de publicação
está em [DEPLOY-HOSTINGER.md](DEPLOY-HOSTINGER.md).
