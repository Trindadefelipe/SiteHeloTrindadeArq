import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Política de Privacidade" };

export default function PrivacidadePage() {
  return (
    <PagePlaceholder
      titulo="Política de Privacidade"
      descricao="O texto completo da política de privacidade será publicado em breve."
    />
  );
}
