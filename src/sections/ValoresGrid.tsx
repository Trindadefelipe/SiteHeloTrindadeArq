import Reveal from "@/components/Reveal";
import { site } from "@/config/site";

export default function ValoresGrid() {
  return (
    <section className="defer-render bg-background px-6 py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-4xl text-center">
        {/* Título */}
        <Reveal>
          <p className="eyebrow mb-3">Nossa essência</p>
          <h2 className="text-3xl tracking-wide md:text-4xl lg:text-5xl">
            {site.slogan}
          </h2>
          <div className="mx-auto mt-6 h-px w-12 bg-accent" />
        </Reveal>
      </div>
    </section>
  );
}
