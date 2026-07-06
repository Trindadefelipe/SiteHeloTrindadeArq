import Link from "next/link";
import Image from "next/image";
import { projetos } from "@/data/projetos";
import { site } from "@/config/site";
import Reveal from "@/components/Reveal";

const categoriaLabel: Record<string, string> = {
  casa: "Residencial",
  apartamento: "Apartamento",
  comercial: "Comercial",
  interiores: "Interiores",
};

export default function ProjetosRecentes() {
  const destaque = projetos.slice(0, 6);

  return (
    <section className="bg-surface px-6 py-24 md:py-32 lg:py-40">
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
                <Image
                  src={projeto.capa}
                  alt={projeto.nome}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay no hover */}
                <div className="absolute inset-0 bg-cafe/0 transition-colors duration-500 group-hover:bg-cafe/55" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="mb-2 text-xs uppercase tracking-[0.2em] text-white/70">
                    {categoriaLabel[projeto.categoria] ?? projeto.categoria}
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
            className="inline-block border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background"
          >
            {site.labels.maisProjetos}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
