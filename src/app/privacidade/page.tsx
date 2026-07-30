import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...criarMetadata({
    titulo: "Política de Privacidade",
    descricao:
      "Política de privacidade do site da Helo Trindade Arquitetura — como tratamos os dados enviados pelo site.",
    caminho: "/privacidade/",
  }),
  robots: { index: false, follow: true },
};

export default function PrivacidadePage() {
  return (
    <PagePlaceholder
      titulo="Política de Privacidade"
      descricao="O texto completo da política de privacidade será publicado em breve."
    />
  );
}
