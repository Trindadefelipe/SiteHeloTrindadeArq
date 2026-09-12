import Reveal from "@/components/Reveal";

/**
 * Cabeçalho padrão de páginas internas (Equipe, Portfólio, Contato).
 * O padding superior compensa o header fixo (h-20).
 */
export default function PageHeader({
  eyebrow,
  titulo,
  descricao,
  center = false,
}: {
  eyebrow?: string;
  titulo: string;
  descricao?: string;
  center?: boolean;
}) {
  return (
    <section className="px-6 pb-10 pt-28 md:px-12 md:pb-16 md:pt-40 lg:px-24">
      <Reveal className={center ? "mx-auto max-w-2xl text-center" : ""}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="text-4xl tracking-wide sm:text-5xl lg:text-6xl">{titulo}</h1>
        {descricao && (
          <p
            className={`mt-5 text-sm leading-relaxed text-muted md:text-base ${
              center ? "mx-auto max-w-xl" : "max-w-xl"
            }`}
          >
            {descricao}
          </p>
        )}
      </Reveal>
    </section>
  );
}
