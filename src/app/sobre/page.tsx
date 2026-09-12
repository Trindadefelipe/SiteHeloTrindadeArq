import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = criarMetadata({
  titulo: "Sobre o escritório",
  descricao:
    "Conheça a H.Trindade Arquitetura, escritório autoral em Londrina que une direção criativa, sensibilidade e excelência técnica em arquitetura e interiores.",
  caminho: "/sobre/",
});

export default function SobrePage() {
  return (
    <main className="min-h-screen">
      {/* Conteúdo Institucional Editorial Centralizado */}
      <section className="px-6 pb-24 pt-28 md:px-12 md:pb-36 md:pt-44 lg:px-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-4">{site.nomeCurto}</p>
            <h1 className="text-4xl tracking-wide md:text-5xl lg:text-6xl">
              {site.nome}
            </h1>
            <p className="mt-4 text-sm text-muted md:text-base">
              {site.sobre.subtitulo}
            </p>

            <div className="mx-auto my-8 h-px w-12 bg-accent" />

            <blockquote className="my-10 font-[family-name:var(--font-heading)] text-xl italic leading-relaxed text-foreground/90 md:text-2xl">
              “{site.sobre.citacao}”
            </blockquote>

            <div className="space-y-6 text-sm leading-relaxed text-muted md:text-base">
              {site.sobre.bio.map((paragrafo, i) => (
                <p key={i}>{paragrafo}</p>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/contato"
                className="inline-flex min-h-11 items-center border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                Entrar em contato
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
