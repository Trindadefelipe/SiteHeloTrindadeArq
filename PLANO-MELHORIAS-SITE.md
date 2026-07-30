# Plano de melhorias — Helo Trindade Arquitetura

Data do levantamento: 29/07/2026

## Objetivo

Atualizar integralmente o portfólio conforme os novos arquivos enviados pelo
cliente, otimizar o site para dispositivos móveis, tornar os canais de contato
funcionais, corrigir footer e navegação e aplicar uma estratégia de SEO local
aliada a GEO.

## Diagnóstico atual

- O código ainda referencia 19 projetos antigos cujas imagens foram removidas.
- A nova estrutura contém 15 projetos e 409 imagens, totalizando cerca de
  3,26 GB.
- Há fotografias individuais com mais de 30 MB.
- O formulário de contato não envia mensagens porque o endpoint continua como
  `[PREENCHER]`.
- O mapa depende de URLs ainda não configuradas e exibe "Mapa em breve".
- A linha inferior do footer não centraliza o copyright em telas maiores quando
  não há crédito de desenvolvimento.
- O link Home do footer está configurado como `/`, mas precisa ser reproduzido
  e validado no contexto real da publicação estática na Hostinger.
- O site já possui metadados básicos, `robots.txt` e `sitemap.xml`, mas ainda
  precisa de canonicals, dados estruturados locais, conteúdo estratégico e
  validação de indexação.

> **Bloqueio de publicação:** não gerar e publicar uma nova versão em produção
> antes da conclusão das Etapas 1 e 2. As páginas atuais ainda apontam para
> imagens que não existem mais.

## Inventário dos novos projetos

### Arquitetônicos — 5 projetos

- Projeto A&B — Recanto do Salto
- Projeto FS — Sun Lake Londrina
- Projeto J&R — Recanto do Salto
- Projeto M&V — The Euro Royal
- Projeto VS — Sun Lake Londrina

### Comerciais — 4 projetos

- Projeto Clínica J&R
- Projeto Clínica PM
- Projeto Escritório HT
- Projeto GT Engenharia

### Interiores — 6 projetos

- Projeto A&J — Grand Palais
- Projeto AH&V — Lumini
- Projeto F&R — Trianon
- Projeto GC — Grand Palais
- Projeto J&R — Le Rêve
- Projeto M&AL — Le Rêve

---

## Etapa 1 — Organização dos projetos e fontes

### Implementação

- Preservar as 409 imagens recebidas sem sobrescrever os arquivos originais.
- Normalizar nomes de pastas e arquivos para URLs sem espaços, acentos ou
  caracteres especiais.
- Criar um cadastro único para cada projeto contendo:
  - nome público;
  - categoria;
  - slug;
  - descrição;
  - localização;
  - ano e metragem, quando disponíveis;
  - imagem de capa;
  - imagem de destaque;
  - ordem da galeria;
  - textos alternativos das imagens.
- Gerar pranchas de contato para facilitar a escolha de capa, destaque e ordem.
- Criar o mapeamento entre URLs antigas e novas:
  - redirecionamento `301` quando houver um substituto equivalente;
  - remoção adequada quando não houver substituto, evitando páginas quebradas
    ou redirecionamentos irrelevantes.

### Critério de aceite

- Os 15 projetos devem possuir cadastro válido e aprovado.
- Nenhuma página ou componente deve referenciar uma imagem removida.
- Capas, destaques e ordem das galerias devem estar definidos antes da geração
  definitiva dos derivados.

---

## Etapa 2 — Pipeline responsivo WebP/AVIF e novo portfólio

### Status de execução — concluída em 29/07/2026

- 409 fontes originais preservadas localmente em `assets-source/projetos` e
  removidas do conteúdo publicado.
- 2.811 arquivos gerados: 1.201 AVIF e 1.610 WebP, incluindo 409 versões de
  lightbox com limite de 3200 px.
- Redução de 3.264,9 MB de fontes para 547,7 MB publicados (83,22%).
- 15 projetos integrados às páginas, cards, home, Instagram e footer.
- `<picture>`, `srcset` e `sizes` aplicados; lightbox grande carregado somente
  quando aberto, com pré-carga controlada das imagens vizinhas.
- Redirecionamento permanente de `/portfolio/le-reve/` e resposta `410 Gone`
  para as cinco URLs antigas sem substituto configurados no `.htaccess`.
- TypeScript e build estático do Next.js aprovados com 26 páginas geradas.
- Métricas detalhadas salvas em `docs/projetos/otimizacao.json`.

### Estratégia recomendada

Preservar os arquivos brutos como fonte ou backup fora do conteúdo publicado.
Para o lightbox, gerar uma versão grande visualmente equivalente, limitada a
aproximadamente 2560–3200 px. Isso evita publicar arquivos de até 31 MB e reduz
o tamanho, o tempo de upload e o consumo de dados.

Caso seja necessário publicar literalmente os arquivos originais, eles só
deverão ser requisitados quando o visitante abrir o lightbox. Essa alternativa
mantém o deploy com pelo menos 3,26 GB e não é a recomendada.

### Pipeline de imagens

Criar um processo automatizado com `sharp` para:

- corrigir a orientação EXIF;
- remover metadados desnecessários;
- impedir ampliação de imagens menores;
- gerar larguras de 480, 960 e 1600 px;
- gerar WebP e AVIF;
- gerar a versão grande do lightbox;
- registrar largura, altura, proporção e caminhos em um manifesto;
- falhar o build quando um arquivo cadastrado estiver ausente.

### Componentes e carregamento

- Criar um componente responsivo baseado em `<picture>`, `srcset` e `sizes`.
- Imagens acima da dobra: prioridade alta somente quando realmente necessário.
- Cards, Instagram e galerias: carregamento sob demanda.
- Lightbox: carregar a versão grande somente ao abrir.
- Pré-carregar de forma controlada apenas a imagem anterior e a seguinte.
- Usar dimensões conhecidas para impedir mudanças de layout.
- Gerar textos alternativos descritivos, sem reutilizar nomes de arquivo.

### Atualização das páginas

- Substituir os 19 registros antigos pelos 15 novos projetos.
- Atualizar filtros, cards, home, projetos recentes e footer.
- Atualizar páginas individuais, breadcrumbs e projetos relacionados.
- Atualizar imagens Open Graph e metadados de compartilhamento.

### Critério de aceite

- O navegador deve escolher automaticamente a menor imagem adequada à tela.
- Nenhuma miniatura deve carregar um arquivo bruto de vários megapixels.
- O lightbox não deve baixar versões grandes antes de ser aberto.
- Todas as páginas dos 15 projetos devem passar pelo build e abrir sem erros.

---

## Etapa 3 — Otimização completa para dispositivos móveis

### Status de execução — implementação concluída em 29/07/2026

- Viewport configurado com `viewport-fit=cover`, `svh`/`dvh` e safe areas para
  aparelhos com notch.
- Header mobile reduzido, menu em tela cheia com transição de 200 ms, fechamento
  por `Esc` e alvos de toque de pelo menos 44 px.
- Hero e lightbox com navegação por swipe, pausa acessível e respeito a
  `prefers-reduced-motion`.
- Campos do formulário ajustados para 16 px e altura mínima de 44 px, evitando
  zoom automático no iPhone.
- Cards essenciais independentes de hover em dispositivos de toque.
- Galeria adaptada por breakpoint; lightbox ajustado para orientação, safe areas,
  foco, teclado e pré-carga controlada.
- Seções abaixo da dobra usam `content-visibility` para adiar pintura.
- Sete imagens do hero convertidas para AVIF/WebP em 480, 960, 1600 e 2200 px;
  variantes AVIF de 480 px ficaram entre aproximadamente 10 e 30 KB.
- TypeScript e build estático aprovados com 26 páginas geradas.

> A homologação final em aparelhos físicos iOS/Android continua recomendada
> antes da publicação. O Edge headless local permitiu carregar o pacote, mas o
> sandbox gráfico do Windows impediu uma matriz automatizada confiável em 390 px.

### Ajustes

- Usar unidades `svh`/`dvh` no hero para evitar oscilações causadas pelas barras
  do Safari e Chrome móvel.
- Reduzir a animação do menu mobile para aproximadamente 200 ms.
- Garantir alvos de toque de pelo menos 44 × 44 px.
- Usar fonte mínima de 16 px nos campos para evitar zoom automático no iPhone.
- Adaptar as galerias para uma ou duas colunas conforme a largura.
- Adequar o lightbox a orientação, safe areas e navegação por toque.
- Eliminar qualquer rolagem horizontal.
- Respeitar `prefers-reduced-motion`.
- Adiar renderização e carregamento de conteúdo fora da viewport.
- Não depender exclusivamente de estados de hover.
- Revisar hierarquia, espaçamento, leitura, foco e contraste.

### Matriz de teste

- Larguras: 320, 360, 375, 390, 412, 768 e 1024 px.
- Chrome Android.
- Safari iOS.
- Orientação retrato e paisagem.
- Navegação por teclado e zoom de 200% em desktop.

### Metas de desempenho

- LCP menor ou igual a 2,5 s.
- INP menor ou igual a 200 ms.
- CLS menor ou igual a 0,1.
- Lighthouse Mobile acima de 90, quando a hospedagem permitir.

### Critério de aceite

O site só será considerado integralmente otimizado para mobile após passar pela
matriz de testes em navegadores móveis reais ou emulados. Capturas isoladas não
são suficientes para afirmar compatibilidade completa.

---

## Etapa 4 — Footer e navegação

### Status de execução — concluída em 29/07/2026

- Slogan institucional centralizado explicitamente em toda a largura disponível.
- Barra inferior reorganizada em três colunas no desktop, mantendo o copyright
  no centro mesmo quando houver crédito de desenvolvimento; no mobile, os dois
  textos permanecem centralizados e empilhados.
- Link Home do footer convertido em navegação HTML direta para `/`, forçando o
  carregamento do `index.html` na raiz de `public_html` e evitando dependência da
  navegação client-side do Next.js no ambiente estático.
- Foco visível por teclado confirmado para links, botões e campos na folha de
  estilos global.
- TypeScript e build estático aprovados com 26 rotas geradas.
- Auditoria dos arquivos finais percorreu 24 documentos HTML e 726 referências
  internas: nenhum destino ausente e todos os footers com o link Home direto.

### Implementação

- Centralizar o slogan institucional do footer.
- Centralizar corretamente a linha de copyright.
- Manter o crédito de desenvolvimento sem deslocar o copyright.
- Reproduzir o problema do link Home no ambiente estático.
- Corrigir o link considerando `trailingSlash`, raiz do domínio e estrutura
  real de `public_html`.
- Testar header, footer, breadcrumbs, CTAs e links de projetos.
- Garantir foco visível e navegação por teclado.

### Critério de aceite

- Footer centralizado nos breakpoints definidos.
- Link Home funcionando a partir de todas as páginas.
- Nenhum link interno retornando 404.

---

## Etapa 5 — Formulário de contato e mapa

### Status de execução — implementação concluída; ativação pendente

- Formulário preparado para envio AJAX ao Formspree, com endpoint incorporado
  no build por `NEXT_PUBLIC_FORMSPREE_ENDPOINT` e exemplo em `.env.example`.
- Validações implementadas para nome, e-mail, telefone opcional e mensagem, com
  erros associados aos campos e foco automático no primeiro campo inválido.
- Honeypot `_gotcha`, timeout de 15 segundos e trava por referência impedem spam
  básico e submissões simultâneas ou duplicadas pelo botão.
- Estados de envio, sucesso, falha e ausência de endpoint são anunciados por
  tecnologias assistivas.
- Consentimento expresso para retorno do contato foi incluído, com link para a
  Política de Privacidade.
- Link “Como chegar” e iframe responsivo do Google Maps são gerados a partir do
  endereço confirmado e o mapa usa carregamento sob demanda. A URL do iframe
  respondeu HTTP 200 na validação.
- Builds com e sem variável de ambiente foram aprovados; o teste confirmou que
  o endpoint configurado é incorporado ao HTML e não permanece no build seguinte.

> Para cumprir integralmente o critério de aceite ainda são necessários o e-mail
> destinatário, a criação/confirmação do formulário no Formspree, o texto final da
> Política de Privacidade e uma mensagem real recebida após a publicação. Esses
> dados externos não estão disponíveis no repositório e não foram inventados.

### Situação atual do formulário

O formulário envia mensagens quando `NEXT_PUBLIC_FORMSPREE_ENDPOINT` está
definido durante o build. No ambiente atual essa variável ainda não existe,
porque o formulário e o e-mail destinatário precisam ser criados e confirmados
na conta do cliente. Sem endpoint, o botão informa que o canal aguarda ativação.

### Estratégia recomendada para o formulário

Usar Formspree ou serviço equivalente, pois o site é exportado como conteúdo
estático e não possui um servidor Next.js em produção.

Implementar:

- e-mail real de destino;
- endpoint do formulário;
- validação de nome, e-mail, telefone e mensagem;
- honeypot e proteção antispam;
- prevenção de envios duplicados;
- estados de envio, sucesso e erro;
- aviso e consentimento de privacidade/LGPD;
- teste comprovado de recebimento;
- alinhamento de todos os CTAs com a página de contato ou WhatsApp correto.

Alternativa: criar um endpoint PHP/SMTP na Hostinger. Essa solução exige
credenciais protegidas no servidor, configuração de e-mail e manutenção.

### Mapa

- Criar link "Como chegar".
- Inserir mapa responsivo e carregado sob demanda.
- Utilizar o endereço:
  `Av. Ayrton Senna da Silva, 1055 — Sala 1502, Londrina/PR`.
- Confirmar o ponto exato antes da publicação.
- Integrar endereço e coordenadas aos dados estruturados locais.

### Critério de aceite

- Mensagem de teste recebida no e-mail correto.
- Estados de sucesso e erro verificados.
- Mapa disponível e abrindo o destino correto no Google Maps.
- Formulário utilizável em Android, iPhone e navegação por teclado.

---

## Etapa 6 — SEO estratégico e GEO

### Status de execução — implementação técnica concluída em 30/07/2026

- Metadados exclusivos e canonicals autorreferentes implementados nas 20 URLs
  indexáveis; todas receberam Open Graph e Twitter Card coerentes.
- Foram gerados 15 cards sociais JPEG de 1200 × 630, um para cada projeto, com
  script reproduzível em `npm run generate:og`.
- JSON-LD global identifica `Organization`, `ProfessionalService`,
  `PostalAddress` e `WebSite`; cada case adiciona `CreativeWork` e
  `BreadcrumbList` coerentes com o conteúdo visível.
- Sitemap contém somente as 20 URLs canônicas, com `lastmod` real e 15 imagens de
  projeto. A política provisória recebeu `noindex` e foi removida do sitemap.
- `robots.txt` foi revisado e continua liberando o rastreamento, informando host e
  sitemap.
- Home recebeu conteúdo factual sobre arquitetura residencial, interiores,
  projetos comerciais, clínicas, processo autoral e localização em Londrina.
- Textos alternativos foram revisados: imagens informativas identificam projeto e
  categoria; miniaturas redundantes e imagens decorativas usam alternativa vazia.
- Build estático aprovado com 26 rotas. Auditoria nos HTML/XML finais encontrou
  zero canonical ou OG URL divergente, zero título duplicado, zero descrição
  ausente, zero JSON-LD inválido e cards corretos nos 15 projetos.
- Estratégia, intenções de busca e operação pós-publicação foram documentadas em
  `SEO-GEO.md`.

> Search Console, Bing Webmaster Tools, Rich Results Test por URL publicada e
> revisão do Google Business Profile dependem do domínio no ar e dos acessos do
> cliente. Permanecem como ativação externa, não como pendência de código.

### Estratégia de pesquisa

Mapear intenções de busca relevantes, como:

- arquiteta em Londrina;
- escritório de arquitetura em Londrina;
- arquitetura residencial de alto padrão;
- arquitetura de interiores;
- projetos comerciais e clínicas.

### SEO técnico e de conteúdo

- Criar títulos e descrições exclusivos por página.
- Definir canonical correto em todas as rotas.
- Criar Open Graph individual para cada projeto.
- Atualizar o sitemap com os 15 projetos e datas de modificação.
- Revisar `robots.txt`.
- Implementar textos alternativos descritivos.
- Usar breadcrumbs semânticos.
- Criar dados estruturados JSON-LD para:
  - `Organization`;
  - `ProfessionalService`;
  - `PostalAddress`;
  - `BreadcrumbList`;
  - projetos como trabalhos criativos ou cases.
- Criar conteúdo factual sobre serviços, processo, localização, especialidades e
  diferenciais.
- Adicionar perguntas frequentes somente quando houver respostas reais e
  visíveis na página.
- Manter nome, endereço e telefone consistentes com o Google Business Profile.

### GEO

Não depender de marcações experimentais ou textos artificiais. As experiências
de busca com IA usam os mesmos fundamentos de rastreamento, conteúdo útil,
clareza, autoridade e dados estruturados coerentes com o conteúdo visível.

O trabalho de GEO deve priorizar:

- respostas claras e factuais;
- identificação consistente da empresa, localização e especialidades;
- cases de projetos com contexto real;
- autoria e experiência demonstráveis;
- estrutura semântica fácil de interpretar;
- conteúdo original em português do Brasil;
- imagens relevantes com contexto textual.

### Serviços externos

- Configurar Google Search Console.
- Configurar ou revisar Bing Webmaster Tools.
- Enviar e validar o sitemap.
- Revisar Google Business Profile.
- Monitorar indexação, consultas e páginas de destino.

### Referências oficiais

- [Google — Recursos de IA e seu site](https://developers.google.com/search/docs/appearance/ai-features)
- [Google — Dados estruturados de empresas locais](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google — Boas práticas para imagens](https://developers.google.com/search/docs/appearance/google-images)

### Critério de aceite

- Metadados, canonicals e dados estruturados válidos.
- Sitemap refletindo somente as páginas publicadas.
- Nenhuma marcação estruturada divergente do conteúdo visível.
- Search Console recebendo o sitemap sem erros críticos.

---

## Etapa 7 — Homologação, publicação e monitoramento

### Status de execução — homologação técnica concluída em 30/07/2026

- Build estático e TypeScript aprovados com Next.js 16.2.12.
- Validador automatizado aprovado para 15 projetos, 2.867 imagens
  manifestadas, 24 arquivos HTML e 20 URLs indexáveis no sitemap.
- Links internos, redirects, rotas removidas, canonicals, JSON-LD, robots,
  sitemap, mapa, estrutura do formulário e arquivos de deploy validados.
- Lighthouse local com acessibilidade, boas práticas e SEO em 100/100 nos
  perfis mobile e desktop; desempenho desktop em 99/100. A medição mobile
  deve ser repetida no domínio publicado, onde cache, rede e infraestrutura
  reais determinam o Core Web Vitals.
- Auditoria npm das dependências de produção concluída com zero
  vulnerabilidades conhecidas. Alertas remanescentes pertencem somente às
  ferramentas locais de lint e não são enviados em `out/`.
- Versão final de `out/` gerada, incluindo `.htaccess`, compressão, cache e
  redirects.

Pendências externas para concluir publicação e monitoramento:

- preencher e testar o endpoint real do formulário;
- receber telefone, e-mail e WhatsApp do cliente;
- obter aprovação visual e de conteúdo;
- criar backup e publicar na Hostinger;
- validar o domínio publicado e configurar Search Console/Business Profile.

Os resultados detalhados e o roteiro de aceite estão em
[HOMOLOGACAO-ETAPA-7.md](HOMOLOGACAO-ETAPA-7.md).

### Validações

- Build de produção e TypeScript.
- Validação do manifesto de imagens.
- Auditoria de links e páginas removidas.
- Teste real do formulário.
- Teste do mapa.
- Lighthouse desktop e mobile.
- Testes de teclado, zoom, contraste e redução de movimento.
- Validação de sitemap, robots, canonical e JSON-LD.
- Revisão das vulnerabilidades reportadas pelo npm sem aplicar correções
  destrutivas automaticamente.

### Publicação

- Gerar backup da versão em produção.
- Publicar primeiro em ambiente de homologação.
- Obter aprovação visual e de conteúdo.
- Gerar a versão final de `out/`.
- Publicar na Hostinger incluindo `.htaccess`.
- Confirmar cache, compressão, imagens, redirects, formulário e mapa após o
  deploy.

### Monitoramento

- Acompanhar erros 404.
- Acompanhar Core Web Vitals.
- Monitorar mensagens enviadas e falhas do formulário.
- Monitorar indexação e consultas orgânicas.

---

## Informações necessárias antes da execução

- E-mail que receberá as mensagens do formulário.
- Telefone público.
- E-mail público.
- Número de WhatsApp com DDI e DDD.
- Autorização para escolher capas e destaques ou seleção feita pelo cliente.
- Descrições, ano, localização e metragem dos projetos, quando disponíveis.
- Confirmação para publicar no lightbox versões grandes otimizadas e preservar
  os arquivos brutos apenas como fonte ou backup.
- Confirmação do ponto exato do escritório no Google Maps.
- Acesso posterior ao Google Search Console e Google Business Profile, caso a
  configuração externa também faça parte da entrega.

## Ordem de execução

1. Organização e aprovação dos dados dos projetos.
2. Pipeline de imagens e reconstrução do portfólio.
3. Otimização mobile e de desempenho.
4. Footer, navegação, formulário e mapa.
5. SEO estratégico e GEO.
6. Homologação, publicação e monitoramento.

Cada etapa deve terminar com validação e aceite antes do início da próxima,
evitando que decisões de conteúdo ou imagens precisem ser refeitas nas etapas
de SEO e publicação.
