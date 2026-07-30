import Reveal from "@/components/Reveal";
import { site, pilares } from "@/config/site";
import {
  FuncionalidadeIcon,
  EsteticaIcon,
  BemEstarIcon,
} from "@/components/icons";

const icones = [FuncionalidadeIcon, EsteticaIcon, BemEstarIcon];

export default function ValoresGrid() {
  return (
    <section className="defer-render bg-background px-6 py-16 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        {/* Título */}
        <Reveal className="mb-16 text-center md:mb-20">
          <p className="eyebrow mb-3">Nossa essência</p>
          <h2 className="text-3xl tracking-wide md:text-4xl lg:text-5xl">
            {site.slogan}
          </h2>
          <div className="mx-auto mt-5 h-px w-12 bg-accent" />
        </Reveal>

        {/* Pilares */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {pilares.map((pilar, i) => {
            const Icone = icones[i] ?? FuncionalidadeIcon;
            return (
              <Reveal
                key={pilar.titulo}
                delay={i * 120}
                className="text-center md:text-left"
              >
                <Icone className="mx-auto h-10 w-10 text-foreground md:mx-0" />
                <h3 className="mt-6 text-2xl tracking-wide md:text-3xl">
                  {pilar.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pilar.texto}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
