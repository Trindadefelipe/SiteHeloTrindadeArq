import HeroCarousel from "@/sections/HeroCarousel";
import ValoresGrid from "@/sections/ValoresGrid";
import ProjetosRecentes from "@/sections/ProjetosRecentes";
import SobreResumo from "@/sections/SobreResumo";

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <ValoresGrid />
      <ProjetosRecentes />
      <SobreResumo />
      {/* Seção Instagram e Footer vêm do layout global */}
    </main>
  );
}
