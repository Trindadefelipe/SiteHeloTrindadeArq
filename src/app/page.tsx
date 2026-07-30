import type { Metadata } from "next";
import HeroCarousel from "@/sections/HeroCarousel";
import ValoresGrid from "@/sections/ValoresGrid";
import ProjetosRecentes from "@/sections/ProjetosRecentes";
import SobreResumo from "@/sections/SobreResumo";
import ServicosLocalizacao from "@/sections/ServicosLocalizacao";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = criarMetadata({
  titulo: "Helo Trindade Arquitetura — Londrina",
  descricao:
    "Escritório de arquitetura e interiores em Londrina, especializado em projetos residenciais de alto padrão, comerciais e clínicas com direção autoral e rigor técnico.",
  caminho: "/",
  inicio: true,
});

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <ValoresGrid />
      <ProjetosRecentes />
      <SobreResumo />
      <ServicosLocalizacao />
      {/* Seção Instagram e Footer vêm do layout global */}
    </main>
  );
}
