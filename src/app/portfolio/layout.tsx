import type { Metadata } from "next";

/**
 * A página de listagem do portfólio é um Client Component (usa filtros com
 * estado), então não pode exportar `metadata`. Este layout server-side supre
 * a metadata da rota /portfolio. As páginas de projeto (/portfolio/[id])
 * sobrescrevem com o seu próprio `generateMetadata`.
 */
export const metadata: Metadata = {
  // `default` cobre a própria /portfolio; `template` propaga o sufixo às páginas
  // de projeto (/portfolio/[id]), que só definem o nome do projeto como título.
  title: {
    default: "Portfólio",
    template: "%s · Helo Trindade Arquitetura",
  },
  description:
    "Projetos de arquitetura, interiores e comerciais assinados pela Helo Trindade — leitura estética, sensibilidade e rigor técnico.",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
