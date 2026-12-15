/**
 * Equipe — dados reais extraídos do manual de marca (nada inventado).
 * Estrutura do escritório: direção criativa (Helo), gestão/comercial (Victor)
 * e equipe técnica. A página usa uma única foto do grupo (a mesma da seção Sobre).
 */

export interface MembroEquipe {
  nome: string;
  cargo: string;
  bio?: string;
}

export const equipe: MembroEquipe[] = [
  {
    nome: "Helo Trindade",
    cargo: "Direção Criativa e Arquitetura",
    bio: "Assinatura autoral do escritório. Conduz a direção criativa de cada projeto, unindo leitura estética, sensibilidade e permanência.",
  },
  {
    nome: "Victor",
    cargo: "Comercial e Gestão",
    bio: "Responsável pela gestão estratégica e relacional do escritório e pelo relacionamento com os clientes.",
  },
  {
    nome: "Equipe Técnica",
    cargo: "Detalhamento e Projeto Executivo",
    bio: "Time especializado em detalhamento, compatibilização e desenvolvimento executivo dos projetos.",
  },
];
