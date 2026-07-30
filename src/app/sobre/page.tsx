import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import BrandPlaceholder from "@/components/BrandPlaceholder";
import { site, pendente } from "@/config/site";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = criarMetadata({
  titulo: "Sobre o escritório",
  descricao:
    "Conheça a Helo Trindade Arquitetura, escritório autoral em Londrina que une direção criativa, sensibilidade e excelência técnica em arquitetura e interiores.",
  caminho: "/sobre/",
});

export default function SobrePage() {
  // não expõe blocos ainda [PREENCHER] (ex.: Visão) ao visitante
  const quemSomos = site.sobre.quemSomos.filter((b) => !pendente(b.texto));

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="px-6 pb-16 pt-28 md:px-12 md:pb-28 md:pt-44 lg:px-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
          <Reveal direction="left" className="order-1">
            <p className="eyebrow mb-4">{site.nomeCurto}</p>
            <h1 className="text-4xl tracking-wide md:text-5xl lg:text-6xl">
              {site.nome}
            </h1>
            <p className="mt-4 text-muted">{site.sobre.subtitulo}</p>
            <blockquote className="mt-8 border-l-2 border-accent pl-5 font-[family-name:var(--font-heading)] text-lg leading-relaxed text-foreground/80 md:text-xl">
              “{site.sobre.citacao}”
            </blockquote>
          </Reveal>
          <Reveal direction="right" className="order-2">
            <BrandPlaceholder
              className="aspect-[3/4] w-full"
              label="Retrato da arquiteta Helo Trindade (em breve)"
            />
          </Reveal>
        </div>
      </section>

      {/* Bio */}
      <section className="px-6 pb-20 md:px-12 md:pb-28 lg:px-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            {site.sobre.bio.map((paragrafo, i) => (
              <p
                key={i}
                className="mt-5 text-sm leading-relaxed text-muted first:mt-0 md:text-base"
              >
                {paragrafo}
              </p>
            ))}
            <Link
              href="/contato"
              className="mt-10 inline-flex min-h-11 items-center border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-foreground hover:text-background"
            >
              Entrar em contato
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Quem Somos */}
      <section className="bg-surface px-6 py-20 md:px-12 md:py-28 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-14 text-center">
            <p className="eyebrow mb-3">Quem somos</p>
            <h2 className="text-3xl tracking-wide md:text-4xl">No que acreditamos</h2>
            <div className="mx-auto mt-5 h-px w-12 bg-accent" />
          </Reveal>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {quemSomos.map((bloco, i) => (
              <Reveal key={bloco.titulo} delay={i * 120} className="text-center md:text-left">
                <h3 className="text-2xl tracking-wide">{bloco.titulo}</h3>
                <div className="mx-auto mt-3 h-px w-8 bg-accent md:mx-0" />
                <p className="mt-4 text-sm leading-relaxed text-muted">{bloco.texto}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Entrevistas, Palestras e Eventos */}
      <section className="px-6 py-20 md:px-12 md:py-28 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-14 text-center">
            <p className="eyebrow mb-3">Presença</p>
            <h2 className="text-3xl tracking-wide md:text-4xl">
              {site.sobre.eventosTitulo}
            </h2>
            <div className="mx-auto mt-5 h-px w-12 bg-accent" />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Reveal key={i} delay={i * 80}>
                <BrandPlaceholder
                  className="aspect-square w-full"
                  label="Foto de evento (em breve)"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
