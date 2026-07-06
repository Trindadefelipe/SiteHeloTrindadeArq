import Image from "next/image";
import { site } from "@/config/site";

/**
 * Placeholder elegante para imagens ainda [PREENCHER] (retrato, equipe).
 * Exibe o monograma da marca sobre um fundo Fendi — parece intencional
 * e deixa claro que a foto real entra depois. Substituir por <Image> quando
 * o arquivo chegar.
 */
export default function BrandPlaceholder({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-fendi/40 ${className}`}
      role="img"
      aria-label={label ?? "Imagem em breve"}
    >
      <Image
        src={site.logos.monogramaClaro}
        alt=""
        width={120}
        height={120}
        className="w-16 h-16 md:w-20 md:h-20 opacity-70"
      />
    </div>
  );
}
