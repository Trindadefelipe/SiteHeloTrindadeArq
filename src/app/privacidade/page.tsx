import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade do site da Helo Trindade Arquitetura — como tratamos os dados enviados pelo site.",
};

export default function PrivacidadePage() {
  return (
    <PagePlaceholder
      titulo="Política de Privacidade"
      descricao="O texto completo da política de privacidade será publicado em breve."
    />
  );
}
