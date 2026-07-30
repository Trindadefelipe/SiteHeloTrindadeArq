import type { Metadata } from "next";
import { criarMetadata } from "@/lib/seo";
import { site } from "@/config/site";

/**
 * A página de listagem do portfólio é um Client Component (usa filtros com
 * estado), então não pode exportar `metadata`. Este layout server-side supre
 * a metadata da rota /portfolio. As páginas de projeto (/portfolio/[id])
 * sobrescrevem com o seu próprio `generateMetadata`.
 */
const metadataPortfolio = criarMetadata({
  titulo: "Portfólio de arquitetura e interiores",
  descricao:
    "Conheça projetos residenciais, comerciais, clínicas e interiores assinados pela Helo Trindade Arquitetura em Londrina, com estética autoral e rigor técnico.",
  caminho: "/portfolio/",
});

export const metadata: Metadata = {
  ...metadataPortfolio,
  title: {
    default: "Portfólio de arquitetura e interiores",
    template: `%s · ${site.nome}`,
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
