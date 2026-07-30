import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import { projetos, categoriaLabel } from "@/data/projetos";
import { site } from "@/config/site";
import Reveal from "@/components/Reveal";

export default function ProjetosRecentes() {
  const destaque = projetos.slice(0, 6);

  return (
    <section className="defer-render bg-surface px-6 py-16 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        {/* Título */}
        <Reveal className="mb-16 text-center md:mb-20">
          <p className="eyebrow mb-3">Portfólio</p>
          <h2 className="text-3xl tracking-wide md:text-4xl lg:text-5xl">
            Projetos Recentes
          </h2>
          <div className="mx-auto mt-5 h-px w-12 bg-accent" />
        </Reveal>

        {/* Grade */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destaque.map((projeto, i) => (
            <Reveal key={projeto.id} delay={(i % 3) * 100}>
              <Link
                href={`/portfolio/${projeto.id}`}
                className="group relative block aspect-[4/5] overflow-hidden"
              >
                <ResponsiveImage
                  imagem={projeto.capa}
                  alt={`${projeto.nome} — projeto de ${categoriaLabel(projeto.categoria).toLowerCase()}`}
                  fill
                  className="project-card-image object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay no hover */}
                <div className="project-card-shade absolute inset-0" />
                <div className="project-card-content absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
                  <span className="mb-2 text-xs uppercase tracking-[0.2em] text-white/70">
                    {categoriaLabel(projeto.categoria)}
                  </span>
                  <h3 className="text-2xl tracking-wide text-white md:text-3xl">
                    {projeto.nome}
                  </h3>
                  <span className="mt-4 border-b border-white/50 pb-1 text-xs uppercase tracking-[0.2em] text-white/90">
                    {site.labels.conhecerProjeto}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex min-h-11 items-center border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            {site.labels.maisProjetos}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
