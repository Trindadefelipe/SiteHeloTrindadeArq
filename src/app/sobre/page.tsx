import type { Metadata } from "next";
import PagePlaceholder from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return <PagePlaceholder titulo="Sobre" />;
}
