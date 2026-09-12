import Link from "next/link";
import { site } from "@/config/site";
import Reveal from "@/components/Reveal";

export default function SobreResumo() {
  return (
    <section className="defer-render bg-background px-6 py-16 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* Retrato da arquiteta */}
          <Reveal direction="left">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-marrom">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/images/sobre/helo-trindade-480.avif 480w, /images/sobre/helo-trindade-960.avif 960w, /images/sobre/helo-trindade-1600.avif 1600w"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <source
                  type="image/webp"
                  srcSet="/images/sobre/helo-trindade-480.webp 480w, /images/sobre/helo-trindade-960.webp 960w, /images/sobre/helo-trindade-1600.webp 1600w"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <img
                  src="/images/sobre/helo-trindade-960.webp"
                  alt="Helo Trindade — Arquiteta"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                />
              </picture>
            </div>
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
