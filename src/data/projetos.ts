import catalogo from "../../content/projetos.json";
import {
  imagensPorProjeto,
  type ImagemProjetoOtimizada,
} from "@/data/projetos.imagens.generated";

export type CategoriaProjeto = "arquitetonico" | "comercial" | "interiores";

export interface Projeto {
  id: string;
  nome: string;
  categoria: CategoriaProjeto;
  capa: ImagemProjetoOtimizada;
  destaque: ImagemProjetoOtimizada;
  galeria: readonly ImagemProjetoOtimizada[];
  descricao?: string;
  localizacao?: string;
  metragem?: string;
  ano?: string;
  statusConteudo: "revisar" | "pendente" | "aprovado";
}

interface ProjetoCatalogo {
  id: string;
  nome: string;
  categoria: CategoriaProjeto;
  descricao: string | null;
  localizacao: string | null;
  metragem: string | null;
  ano: string | null;
  capaIndice: number;
  destaqueIndice: number;
  statusConteudo: Projeto["statusConteudo"];
}

function imagemNoIndice(
  imagens: readonly ImagemProjetoOtimizada[],
  indice: number,
  projetoId: string
) {
  const imagem = imagens[indice - 1];
  if (!imagem) {
    throw new Error(`Imagem #${indice} não encontrada no projeto ${projetoId}.`);
  }
  return imagem;
}

/**
 * Cadastro público consumido pelas páginas. O conteúdo editorial fica em
 * content/projetos.json; dimensões e caminhos das fontes são gerados pelo
 * script scripts/projetos/catalogar.mjs.
 */
export const projetos: Projeto[] = (catalogo.projetos as ProjetoCatalogo[]).map(
  (item) => {
    const imagens = imagensPorProjeto[item.id];
    if (!imagens?.length) {
      throw new Error(`Projeto sem imagens catalogadas: ${item.id}.`);
    }

    return {
      id: item.id,
      nome: item.nome,
      categoria: item.categoria,
      capa: imagemNoIndice(imagens, item.capaIndice, item.id),
      destaque: imagemNoIndice(imagens, item.destaqueIndice, item.id),
      galeria: imagens,
      descricao: item.descricao ?? undefined,
      localizacao: item.localizacao ?? undefined,
      metragem: item.metragem ?? undefined,
      ano: item.ano ?? undefined,
      statusConteudo: item.statusConteudo,
    };
  }
);

export const categoriasFiltro = [
  { value: "arquitetonico", label: "Arquitetônico" },
  { value: "interiores", label: "Interiores" },
  { value: "comercial", label: "Comercial" },
  { value: "todos", label: "Todos" },
] as const;

export function categoriaLabel(cat: string): string {
  const map: Record<string, string> = {
    arquitetonico: "Arquitetônico",
    comercial: "Comercial",
    interiores: "Interiores",
  };
  return map[cat] ?? cat;
}
