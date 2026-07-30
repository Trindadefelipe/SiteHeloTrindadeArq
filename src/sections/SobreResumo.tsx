import Link from "next/link";
import { site } from "@/config/site";
import Reveal from "@/components/Reveal";
import BrandPlaceholder from "@/components/BrandPlaceholder";

export default function SobreResumo() {
  return (
    <section className="defer-render bg-background px-6 py-16 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* Retrato da Helo — [PREENCHER] (placeholder de marca) */}
          <Reveal direction="left">
            <BrandPlaceholder
              className="aspect-[3/4] w-full"
              label="Retrato da arquiteta Helo Trindade (em breve)"
            />
          </Reveal>

          {/* Texto */}
          <Reveal direction="right">
            <p className="eyebrow mb-3">{site.sobreResumo.titulo}</p>
            <h2 className="text-3xl tracking-wide md:text-4xl lg:text-5xl">
              {site.frases[0]}
            </h2>
            <div className="mt-5 h-px w-12 bg-accent" />

            {site.sobreResumo.paragrafos.map((paragrafo, i) => (
              <p
                key={i}
                className="mt-6 text-sm leading-relaxed text-muted md:text-base"
              >
                {paragrafo}
              </p>
            ))}

            <Link
              href="/sobre"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:text-muted"
            >
              {site.labels.saibaMais}
              <span className="text-base">&rarr;</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
