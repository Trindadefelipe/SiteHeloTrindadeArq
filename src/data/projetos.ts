export interface Projeto {
  id: string;
  nome: string;
  categoria: "casa" | "apartamento" | "comercial" | "interiores";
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

export const projetos: Projeto[] = [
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
    id: "clinica-jr",
    nome: "Clínica J&R",
    categoria: "comercial",
    capa: "/images/projetos/clinica-jr/1.jpg",
    destaque: "/images/projetos/clinica-jr/2.jpg",
    galeria: gerarGaleria("clinica-jr", 20),
    descricao: "Uma clínica pensada para acolher. O rigor do ambiente de saúde encontra a serenidade — luz suave, materialidade calorosa e a sensação de cuidado desde a entrada.",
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
];

/** Filtros de categoria do portfólio (só as categorias que existem hoje). */
export const categoriasFiltro = [
  { value: "todos", label: "Todos" },
  { value: "comercial", label: "Comercial" },
  { value: "interiores", label: "Interiores" },
] as const;

/** Rótulo legível de uma categoria — fonte única (usado na Home e no Portfólio). */
export function categoriaLabel(cat: string): string {
  const map: Record<string, string> = {
    casa: "Residencial",
    apartamento: "Apartamento",
    comercial: "Comercial",
    interiores: "Interiores",
  };
  return map[cat] ?? cat;
}
