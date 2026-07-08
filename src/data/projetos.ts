export interface Projeto {
  id: string;
  nome: string;
  categoria: "arquitetonico" | "comercial" | "interiores";
  capa: string;
  destaque: string;
  galeria: string[];
  descricao?: string;
  localizacao?: string;
  metragem?: string;
  ano?: string;
}

function gerarGaleria(pasta: string, quantidade: number): string[] {
  return Array.from({ length: quantidade }, (_, i) => `/images/projetos/${pasta}/${i + 1}.jpg`);
}

// Ordem pensada para a Home: "Projetos Recentes" usa os 6 primeiros — mix das
// 3 categorias. O restante segue agrupado por afinidade. Reordene à vontade.
export const projetos: Projeto[] = [
  // ---- Arquitetônico -------------------------------------------------------
  {
    id: "recanto-do-salto-ab",
    nome: "Recanto do Salto A&B",
    categoria: "arquitetonico",
    capa: "/images/projetos/recanto-do-salto-ab/1.jpg",
    destaque: "/images/projetos/recanto-do-salto-ab/2.jpg",
    galeria: gerarGaleria("recanto-do-salto-ab", 14),
    descricao: "No Recanto do Salto, a arquitetura se abre para a paisagem. Volumes generosos, luz natural e materialidade honesta compõem um refúgio onde o construído e o entorno respiram juntos.",
  },
  {
    id: "le-reve",
    nome: "Le Rève",
    categoria: "interiores",
    capa: "/images/projetos/le-reve/1.jpg",
    destaque: "/images/projetos/le-reve/2.jpg",
    galeria: gerarGaleria("le-reve", 14),
    descricao: "Le Rève é um convite à quietude. Interiores de atmosfera envolvente, onde a luz suave e a materialidade calorosa traduzem um jeito sereno de viver.",
  },
  {
    id: "loja-vera-guirro",
    nome: "Loja Vera Guirro",
    categoria: "comercial",
    capa: "/images/projetos/loja-vera-guirro/1.jpg",
    destaque: "/images/projetos/loja-vera-guirro/2.jpg",
    galeria: gerarGaleria("loja-vera-guirro", 11),
    descricao: "Um espaço comercial concebido como extensão da marca — onde a experiência de compra nasce da atmosfera, da matéria e do detalhe.",
  },
  {
    id: "acacia-imperial",
    nome: "Acácia Imperial",
    categoria: "arquitetonico",
    capa: "/images/projetos/acacia-imperial/1.jpg",
    destaque: "/images/projetos/acacia-imperial/2.jpg",
    galeria: gerarGaleria("acacia-imperial", 14),
    descricao: "Acácia Imperial reúne presença e sofisticação silenciosa. Uma arquitetura de proporções seguras, onde cada material foi escolhido para permanecer além do tempo.",
  },
  {
    id: "grand-palais-gc",
    nome: "Grand Palais GC",
    categoria: "interiores",
    capa: "/images/projetos/grand-palais-gc/1.jpg",
    destaque: "/images/projetos/grand-palais-gc/2.jpg",
    galeria: gerarGaleria("grand-palais-gc", 14),
    descricao: "Uma residência no Grand Palais em leitura autoral — materialidade, iluminação e detalhe conduzem a experiência de cada ambiente.",
  },
  {
    id: "clinica-pm",
    nome: "Clínica PM",
    categoria: "comercial",
    capa: "/images/projetos/clinica-pm/1.jpg",
    destaque: "/images/projetos/clinica-pm/2.jpg",
    galeria: gerarGaleria("clinica-pm", 26),
    descricao: "Um ambiente clínico onde funcionalidade e sofisticação silenciosa caminham juntas — cada decisão a serviço de quem recebe e de quem é recebido.",
  },
  {
    id: "recanto-do-salto-jr",
    nome: "Recanto do Salto J&R",
    categoria: "arquitetonico",
    capa: "/images/projetos/recanto-do-salto-jr/1.jpg",
    destaque: "/images/projetos/recanto-do-salto-jr/2.jpg",
    galeria: gerarGaleria("recanto-do-salto-jr", 14),
    descricao: "Outra leitura do Recanto do Salto — linhas contemporâneas e integração fluida entre interior e exterior, pensadas para a vida que acontece entre a casa e a natureza.",
  },
  {
    id: "sun-lake-fs",
    nome: "Sun Lake FS",
    categoria: "arquitetonico",
    capa: "/images/projetos/sun-lake-fs/1.jpg",
    destaque: "/images/projetos/sun-lake-fs/2.jpg",
    galeria: gerarGaleria("sun-lake-fs", 14),
    descricao: "No Sun Lake, o morar ganha serenidade. Ambientes integrados, paleta sóbria e enquadramentos precisos da vista transformam o espaço em um retiro de quietude.",
  },
  {
    id: "sun-lake-vs",
    nome: "Sun Lake VS",
    categoria: "arquitetonico",
    capa: "/images/projetos/sun-lake-vs/1.jpg",
    destaque: "/images/projetos/sun-lake-vs/2.jpg",
    galeria: gerarGaleria("sun-lake-vs", 14),
    descricao: "Uma segunda leitura do Sun Lake — materiais quentes e composição depurada criam uma atmosfera acolhedora e atemporal, feita para permanecer.",
  },
  {
    id: "the-euro-royal",
    nome: "The Euro Royal",
    categoria: "arquitetonico",
    capa: "/images/projetos/the-euro-royal/1.jpg",
    destaque: "/images/projetos/the-euro-royal/2.jpg",
    galeria: gerarGaleria("the-euro-royal", 11),
    descricao: "The Euro Royal traduz elegância contemporânea em cada detalhe. Rigor na composição e refinamento na matéria, para um morar que impressiona sem excesso.",
  },
  {
    id: "grand-palais-aj",
    nome: "Grand Palais A&J",
    categoria: "interiores",
    capa: "/images/projetos/grand-palais-aj/1.jpg",
    destaque: "/images/projetos/grand-palais-aj/2.jpg",
    galeria: gerarGaleria("grand-palais-aj", 14),
    descricao: "No Grand Palais, os interiores nascem da rotina de quem habita. Integração, luz e curadoria de acabamentos compõem uma atmosfera de permanência e conforto.",
  },
  {
    id: "trianon",
    nome: "Trianon",
    categoria: "interiores",
    capa: "/images/projetos/trianon/1.jpg",
    destaque: "/images/projetos/trianon/2.jpg",
    galeria: gerarGaleria("trianon", 14),
    descricao: "No Trianon, sofisticação e aconchego caminham juntos. Texturas, madeira e uma iluminação pensada dão calor a um interior de linhas depuradas.",
  },
  {
    id: "royal-park",
    nome: "Royal Park",
    categoria: "interiores",
    capa: "/images/projetos/royal-park/1.jpg",
    destaque: "/images/projetos/royal-park/2.jpg",
    galeria: gerarGaleria("royal-park", 14),
    descricao: "Royal Park combina elegância e funcionalidade. Uma leitura de interiores que valoriza a rotina com curadoria de materiais e detalhes que comunicam.",
  },
  {
    id: "lumini",
    nome: "Lumini",
    categoria: "interiores",
    capa: "/images/projetos/lumini/1.jpg",
    destaque: "/images/projetos/lumini/2.jpg",
    galeria: gerarGaleria("lumini", 14),
    descricao: "Lumini é sobre luz e leveza. Ambientes que se integram com fluidez, em uma paleta clara e serena que amplia a sensação de bem-estar.",
  },
  {
    id: "epic",
    nome: "Projeto EPIC",
    categoria: "interiores",
    capa: "/images/projetos/epic/1.jpg",
    destaque: "/images/projetos/epic/2.jpg",
    galeria: gerarGaleria("epic", 9),
    descricao: "Interiores para viver com intenção. No EPIC, ambientes integrados e curadoria de materiais traduzem quem habita o espaço.",
  },
  {
    id: "la-torre",
    nome: "Projeto La Torre",
    categoria: "interiores",
    capa: "/images/projetos/la-torre/1.jpg",
    destaque: "/images/projetos/la-torre/2.jpg",
    galeria: gerarGaleria("la-torre", 30),
    descricao: "No La Torre, cada ambiente parte da rotina de quem vive ali. Integração, luz e acabamentos refinados compõem uma atmosfera de permanência.",
  },
  {
    id: "clinica-jr",
    nome: "Clínica J&R",
    categoria: "comercial",
    capa: "/images/projetos/clinica-jr/1.jpg",
    destaque: "/images/projetos/clinica-jr/2.jpg",
    galeria: gerarGaleria("clinica-jr", 20),
    descricao: "Uma clínica pensada para acolher. O rigor do ambiente de saúde encontra a serenidade — luz suave, materialidade calorosa e a sensação de cuidado desde a entrada.",
  },
  {
    id: "escritorio-ht",
    nome: "Escritório HT",
    categoria: "comercial",
    capa: "/images/projetos/escritorio-ht/1.jpg",
    destaque: "/images/projetos/escritorio-ht/2.jpg",
    galeria: gerarGaleria("escritorio-ht", 9),
    descricao: "O escritório da Helo Trindade, projetado como manifesto da própria marca: autoralidade, precisão e uma estética que fala baixo. O lugar onde os projetos nascem.",
  },
  {
    id: "gt-engenharia",
    nome: "GT Engenharia",
    categoria: "comercial",
    capa: "/images/projetos/gt-engenharia/1.jpg",
    destaque: "/images/projetos/gt-engenharia/2.jpg",
    galeria: gerarGaleria("gt-engenharia", 13),
    descricao: "Um ambiente corporativo de presença sóbria e contemporânea — estrutura e estética a serviço de um espaço de trabalho que comunica seriedade sem rigidez.",
  },
];

/** Filtros de categoria do portfólio (as 3 categorias do escritório). */
export const categoriasFiltro = [
  { value: "todos", label: "Todos" },
  { value: "arquitetonico", label: "Arquitetônico" },
  { value: "comercial", label: "Comercial" },
  { value: "interiores", label: "Interiores" },
] as const;

/** Rótulo legível de uma categoria — fonte única (usado na Home e no Portfólio). */
export function categoriaLabel(cat: string): string {
  const map: Record<string, string> = {
    arquitetonico: "Arquitetônico",
    comercial: "Comercial",
    interiores: "Interiores",
  };
  return map[cat] ?? cat;
}
