import Reveal from "@/components/Reveal";

/**
 * Cabeçalho padrão de páginas internas (Equipe, Portfólio, Contato).
 * O padding superior compensa o header fixo (h-20).
 */
export default function PageHeader({
  eyebrow,
  titulo,
  descricao,
}: {
  eyebrow?: string;
  titulo: string;
  descricao?: string;
}) {
  return (
    <section className="px-6 pb-12 pt-36 md:px-12 md:pb-16 md:pt-40 lg:px-24">
      <Reveal>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="text-4xl tracking-wide md:text-5xl lg:text-6xl">{titulo}</h1>
        {descricao && (
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {descricao}
          </p>
        )}
      </Reveal>
    </section>
  );
}
