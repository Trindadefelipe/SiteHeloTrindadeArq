import Link from "next/link";
import Reveal from "@/components/Reveal";
import { site } from "@/config/site";

const servicos = [
  {
    titulo: "Arquitetura residencial",
    texto:
      "Projetos residenciais de alto padrão desenvolvidos a partir da rotina, da luz, da matéria e da forma de viver de cada cliente.",
  },
  {
    titulo: "Arquitetura de interiores",
    texto:
      "Interiores autorais com curadoria de materiais, proporção, funcionalidade e uma estética pensada para permanecer.",
  },
  {
    titulo: "Projetos comerciais e clínicas",
    texto:
      "Espaços comerciais, corporativos e de saúde que alinham experiência, identidade e precisão técnica.",
  },
] as const;

export default function ServicosLocalizacao() {
  return (
    <section
      aria-labelledby="servicos-localizacao-titulo"
      className="defer-render bg-fendi/15 px-6 py-16 md:px-12 md:py-24 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-4">Escritório de arquitetura em Londrina</p>
          <h2
            id="servicos-localizacao-titulo"
            className="text-3xl leading-tight tracking-wide md:text-4xl"
          >
            Arquitetura e interiores com leitura individual
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
            A Helo Trindade Arquitetura é um escritório autoral localizado em Londrina, Paraná.
            Cada trabalho combina direção criativa, sensibilidade e rigor técnico para transformar
            necessidades reais em espaços coerentes com quem vive ou trabalha neles.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 border-y border-border py-10 md:grid-cols-3 md:gap-10">
          {servicos.map((servico, indice) => (
            <Reveal key={servico.titulo} delay={indice * 80}>
              <article>
                <h3 className="text-xl tracking-wide">{servico.titulo}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{servico.texto}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow mb-2">Onde estamos</p>
            <address className="text-sm not-italic leading-relaxed text-muted">
              {site.contato.endereco}
            </address>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/contato"
              className="inline-flex min-h-11 items-center border-b border-foreground text-xs uppercase tracking-[0.18em] transition-colors hover:text-muted"
            >
              Fale com o escritório
            </Link>
            <a
              href={site.contato.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border-b border-foreground text-xs uppercase tracking-[0.18em] transition-colors hover:text-muted"
            >
              Como chegar
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
