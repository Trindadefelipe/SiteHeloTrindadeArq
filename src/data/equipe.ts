/**
 * Equipe — dados reais extraídos do manual de marca (nada inventado).
 * Estrutura do escritório: direção criativa (Helo), gestão/comercial (Victor)
 * e equipe técnica. Fotos ainda não disponíveis → [PREENCHER].
 */
import { P } from "@/config/site";

export interface MembroEquipe {
  nome: string;
  cargo: string;
  foto: string;
  bio?: string;
}

export const equipe: MembroEquipe[] = [
  {
    nome: "Helo Trindade",
    cargo: "Direção Criativa e Arquitetura",
    foto: P("retrato da Helo Trindade (vertical)"),
    bio: "Assinatura autoral do escritório. Conduz a direção criativa de cada projeto, unindo leitura estética, sensibilidade e permanência.",
  },
  {
    nome: "Victor",
    cargo: "Comercial e Gestão",
    foto: P("foto do Victor"),
    bio: "Responsável pela gestão estratégica e relacional do escritório e pelo relacionamento com os clientes.",
  },
  {
    nome: "Equipe Técnica",
    cargo: "Detalhamento e Projeto Executivo",
    foto: P("foto da equipe técnica"),
    bio: "Time especializado em detalhamento, compatibilização e desenvolvimento executivo dos projetos.",
  },
];
