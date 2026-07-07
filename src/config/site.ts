/**
 * ============================================================================
 *  CONFIG CENTRAL DO SITE — Helo Trindade Arquitetura
 * ============================================================================
 *  Este é o ÚNICO arquivo que você precisa editar para trocar textos, contatos,
 *  redes sociais, links do Instagram e informações da marca.
 *
 *  Convenção: valores ainda não confirmados aparecem como `[PREENCHER: ...]`.
 *  Todos eles estão listados no final do arquivo (PENDENCIAS) e no guia de
 *  entrega. Procure por "PREENCHER" para achar rapidamente.
 *
 *  Fonte do conteúdo: manual de marca "Universo de Marca — Helo Trindade
 *  Arquitetura" (visual_HeloTrindade/apresentacao.pdf). Nada foi inventado.
 * ============================================================================
 */

/** Marca a informação como pendente de preenchimento pelo cliente. */
export const P = (descricao: string) => `[PREENCHER: ${descricao}]`;

/** Retorna true se o valor ainda é um placeholder [PREENCHER]. Útil para esconder blocos vazios. */
export const pendente = (valor: string) => valor.startsWith("[PREENCHER");

export const site = {
  // ---- Identidade -----------------------------------------------------------
  nome: "Helo Trindade Arquitetura",
  nomeCurto: "Helo Trindade",
  slogan: "Arquitetura com alma.",
  // Domínio pretendido (a confirmar na compra na Hostinger)
  url: "https://helotrindadearq.com.br",

  // Descrição institucional (usada em meta tags e no topo do site)
  descricao:
    "Escritório autoral de arquitetura e interiores de alto padrão, com projetos residenciais profundamente personalizados — leitura estética, sensibilidade e rigor técnico.",

  // O que a marca É / FAZ / FALA (manual de marca)
  posicionamento: {
    e: "Um escritório autoral de arquitetura e interiores que une direção criativa, sofisticação silenciosa e excelência técnica.",
    faz: "Cria projetos residenciais de alto padrão profundamente personalizados, desenvolvidos com leitura estética, sensibilidade e rigor técnico.",
    fala: "Sobre arquitetura como experiência. Sobre estética com intenção. Sobre espaços que refletem identidade, permanência e forma de viver.",
  },

  // Manifesto — frases reais do manual, para a página Sobre e destaques
  manifesto: [
    "Não criamos para impressionar por excesso. Criamos para fazer sentido.",
    "Cada projeto nasce de uma leitura única. Da rotina. Da estética. Da luz. Da matéria. Da vida que acontece ali.",
    "Beleza sem profundidade se perde. Técnica sem alma não permanece.",
    "A arquitetura em que acreditamos não grita. Fala com a alma.",
  ],

  // Frases de apoio (para hero, seções e legendas)
  frases: [
    "Projetos que refletem quem vive neles.",
    "A estética certa muda a experiência.",
    "O detalhe também comunica.",
    "Espaços precisam fazer sentido antes de impressionar.",
  ],

  // ---- Logos (oficiais, extraídas de visual_HeloTrindade) -------------------
  // Wordmark principal "HeloTRINDADE · ARQUITETURA" e monograma "H.",
  // cada um nas 4 cores da marca. Use a variante clara sobre fundos escuros
  // e a escura sobre fundos claros.
  logos: {
    principalClaro: "/images/logo/logo-principal-claro.png", // Algodão (fundo escuro)
    principalEscuro: "/images/logo/logo-principal-escuro.png", // Café (fundo claro)
    principalFendi: "/images/logo/logo-principal-fendi.png",
    principalMarrom: "/images/logo/logo-principal-marrom.png",
    monogramaClaro: "/images/logo/monograma-claro.png",
    monogramaEscuro: "/images/logo/monograma-escuro.png",
    monogramaFendi: "/images/logo/monograma-fendi.png",
    curtoClaro: "/images/logo/logo-curto-claro.png", // wordmark curto "TRINDADE"
  },

  // ---- Rótulos reutilizáveis (CTAs) -----------------------------------------
  labels: {
    conhecerProjeto: "Conhecer projeto",
    maisProjetos: "Mais projetos",
    saibaMais: "Saiba mais",
    verPortfolio: "Ver portfólio completo",
  },

  // ---- Resumo "Sobre" na Home -----------------------------------------------
  sobreResumo: {
    titulo: "Sobre",
    paragrafos: [
      "A Helo Trindade é um escritório autoral de arquitetura e interiores que une direção criativa, sofisticação silenciosa e excelência técnica.",
      "Criamos projetos residenciais de alto padrão, profundamente personalizados — cada espaço nasce de uma leitura única da rotina, da luz e da forma de viver.",
    ],
  },

  // ---- Página "Sobre" (conteúdo real do manual de marca) --------------------
  sobre: {
    subtitulo: "Arquitetura e interiores autorais de alto padrão",
    citacao: "Arquitetura não é apenas construir ambientes. É construir formas de viver.",
    bio: [
      "A Helo Trindade é um escritório autoral de arquitetura e interiores especializado em projetos residenciais de alto padrão, profundamente personalizados.",
      "Sob a direção criativa de Helo Trindade, cada projeto nasce de uma leitura única — da rotina, da estética, da luz, da matéria e da vida que acontece ali. Unimos criação e precisão, sensibilidade e estrutura, intuição e técnica.",
      "Não criamos para impressionar por excesso. Criamos para fazer sentido — em escolhas que permanecem além do tempo. A arquitetura em que acreditamos não grita: fala com a alma.",
    ],
    // Quem Somos — Missão e Valores vêm do manual; Visão ainda não está definida.
    quemSomos: [
      {
        titulo: "Missão",
        texto:
          "Criar espaços que traduzam identidade, sensibilidade e permanência, transformando arquitetura em uma experiência profundamente pessoal.",
      },
      {
        titulo: "Visão",
        texto: P(
          "visão da marca — sugestão: ser referência em arquitetura autoral de alto padrão, reconhecida pela profundidade estética e pelo rigor técnico"
        ),
      },
      {
        titulo: "Valores",
        texto:
          "Autoralidade, curadoria, precisão, sensibilidade e permanência — sofisticação silenciosa, com rigor técnico e olhar humano.",
      },
    ],
    eventosTitulo: "Entrevistas, Palestras e Eventos",
  },

  // ---- Navegação ------------------------------------------------------------
  // Fonte única do menu (Header e Footer leem daqui a partir da Fase 2).
  nav: [
    { label: "Home", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Equipe", href: "/equipe" },
    { label: "Portfólio", href: "/portfolio" },
    { label: "Contato", href: "/contato" },
  ],

  // ---- Contato --------------------------------------------------------------
  contato: {
    // Endereço real (manual de marca)
    endereco: "Av. Ayrton Senna da Silva, 1055 — Sala 1502, Londrina/PR",
    // Pendentes de confirmação com o cliente:
    telefone: P("telefone de contato, ex.: (43) 99999-9999"),
    email: P("e-mail de contato, ex.: contato@helotrindadearq.com.br"),
    // WhatsApp: só o número com DDI e DDD, sem símbolos. Ex.: 5543999999999
    whatsapp: P("número WhatsApp com DDI+DDD, ex.: 5543999999999"),
    // Mensagem pré-preenchida do WhatsApp (link api.whatsapp.com)
    whatsappMensagem:
      "Olá, vim pelo site e gostaria de conversar sobre um projeto de arquitetura.",
    // Link "Como Chegar" (Google Maps)
    mapsUrl: P("link do Google Maps do escritório (Como Chegar)"),
    // Embed do mapa (iframe src) — opcional
    mapsEmbed: P("URL de embed do Google Maps (iframe), opcional"),
  },

  // ---- Redes sociais --------------------------------------------------------
  // IMPORTANTE: use apenas perfis REAIS. Só o Instagram foi confirmado.
  redes: {
    instagram: {
      handle: "@helotrindade.arq",
      url: "https://www.instagram.com/helotrindade.arq/",
    },
    // Adicione outras redes SOMENTE se existirem de fato (não inventar):
    // facebook: { url: "..." },
    // linkedin: { url: "..." },
    // pinterest: { url: "..." },
  },

  // ---- Rodapé ---------------------------------------------------------------
  footer: {
    // Assinatura de copyright (o ano é preenchido automaticamente no componente)
    copyright: "Helo Trindade Arquitetura",
    creditoDesenvolvimento: P("crédito de desenvolvimento, ex.: Desenvolvido por ..."),
  },

  // ---- Formulário de contato ------------------------------------------------
  // Sem back-end no plano estático (Hostinger). O envio será conectado a um
  // serviço externo. Cole aqui o endpoint do Formspree/Web3Forms na Fase 4.
  formulario: {
    endpoint: P("endpoint do Formspree/Web3Forms, ex.: https://formspree.io/f/xxxx"),
  },
} as const;

// ---- Pilares da Home (Funcionalidade · Estética · Bem-Estar) ----------------
export const pilares = [
  {
    titulo: "Funcionalidade",
    texto:
      "Cada espaço nasce de uma leitura única — da rotina, da luz, da forma de viver. Projetamos para fazer sentido antes de impressionar.",
  },
  {
    titulo: "Estética",
    texto:
      "Beleza com intenção. Composição, proporção e matéria conduzidas por um olhar autoral, refinado e contemporâneo.",
  },
  {
    titulo: "Bem-Estar",
    texto:
      "Ambientes que acolhem e permanecem. Arquitetura pensada para a vida que acontece ali, com sofisticação silenciosa.",
  },
] as const;

// ---- Seção Instagram (grade estática) ---------------------------------------
// Cada tile aponta para um post específico. Enquanto os links não forem
// fornecidos, usamos o perfil como fallback (site.redes.instagram.url).
// `video: true` exibe o ícone de "play" sobre o tile.
// As miniaturas usam fotos de projeto como placeholder até virem imagens do feed.
export interface InstagramTile {
  img: string;
  url: string;
  video?: boolean;
  alt: string;
}

export const instagramTiles: InstagramTile[] = [
  { img: "/images/projetos/la-torre/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto de interiores" },
  { img: "/images/projetos/epic/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto de interiores" },
  { img: "/images/projetos/loja-vera-guirro/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto comercial" },
  { img: "/images/projetos/clinica-pm/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto comercial" },
  { img: "/images/projetos/gt-engenharia/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto corporativo" },
  { img: "/images/projetos/clinica-jr/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — projeto comercial" },
  { img: "/images/projetos/la-torre/5.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — detalhe de projeto" },
  { img: "/images/projetos/escritorio-ht/1.jpg", url: site.redes.instagram.url, alt: "Post do Instagram — escritório Helo Trindade" },
];

export type Site = typeof site;
