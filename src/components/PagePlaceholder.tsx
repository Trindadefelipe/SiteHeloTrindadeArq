/**
 * Placeholder temporário de página (Fase 2).
 * Mantém a navegação sem 404 enquanto as páginas completas são construídas
 * na Fase 4. Substituir pelo conteúdo real depois.
 */
export default function PagePlaceholder({
  titulo,
  descricao,
}: {
  titulo: string;
  descricao?: string;
}) {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <p className="eyebrow mb-4">Helo Trindade Arquitetura</p>
      <h1 className="text-4xl md:text-5xl mb-5">{titulo}</h1>
      <p className="text-muted max-w-md">
        {descricao ?? "Conteúdo completo em breve."}
      </p>
    </main>
  );
}
