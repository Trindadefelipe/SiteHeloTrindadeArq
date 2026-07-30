import ResponsiveImage from "@/components/ResponsiveImage";
import { site } from "@/config/site";
import { instagramTiles } from "@/data/instagram";
import Reveal from "@/components/Reveal";
import { InstagramIcon, PlayIcon } from "@/components/icons";

/**
 * Seção "Nos Acompanhe no Instagram" — grade ESTÁTICA (não é feed ao vivo).
 * Cada tile aponta para o link configurado em site.ts (fallback: perfil).
 * Tiles com `video: true` exibem o ícone de play.
 */
export default function InstagramSection() {
  return (
    <section className="defer-render bg-background px-6 py-16 md:px-12 md:py-28">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-12">
          <p className="eyebrow mb-3">Instagram</p>
          <h2 className="text-3xl md:text-4xl mb-5">Nos Acompanhe no Instagram</h2>
          <a
            href={site.redes.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <InstagramIcon className="w-4 h-4" />
            {site.redes.instagram.handle}
          </a>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 md:gap-3">
          {instagramTiles.map((tile, i) => (
            <Reveal key={i} delay={(i % 8) * 60}>
              <a
                href={tile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tile.alt}
                className="group relative block aspect-square overflow-hidden bg-marrom"
              >
                <ResponsiveImage
                  imagem={tile.img}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 12vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-cafe/0 group-hover:bg-cafe/25 transition-colors duration-500" />
                {tile.video && (
                  <span className="absolute inset-0 grid place-items-center">
                    <PlayIcon className="w-8 h-8 text-white/90 drop-shadow" />
                  </span>
                )}
                <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <InstagramIcon className="w-6 h-6 text-white" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
