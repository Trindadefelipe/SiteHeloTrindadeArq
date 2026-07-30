import type { ImagemProjetoOtimizada } from "@/data/projetos.imagens.generated";

interface ResponsiveProjectImageProps {
  imagem: ImagemProjetoOtimizada;
  alt: string;
  sizes: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
}

function srcSet(variants: ImagemProjetoOtimizada["webp"]) {
  return variants.map((variant) => `${variant.src} ${variant.largura}w`).join(", ");
}

export default function ResponsiveProjectImage({
  imagem,
  alt,
  sizes,
  className = "",
  fill = false,
  priority = false,
}: ResponsiveProjectImageProps) {
  const fallback = imagem.webp.at(-1);
  if (!fallback) return null;

  const imageClassName = fill
    ? `absolute inset-0 h-full w-full ${className}`
    : className;

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(imagem.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(imagem.webp)} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback.src}
        srcSet={srcSet(imagem.webp)}
        sizes={sizes}
        alt={alt}
        width={fallback.largura}
        height={fallback.altura}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={imageClassName}
      />
    </picture>
  );
}
