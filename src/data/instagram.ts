import { site } from "@/config/site";
import { projetos } from "@/data/projetos";
import type { ImagemProjetoOtimizada } from "@/data/projetos.imagens.generated";

export interface InstagramTile {
  img: ImagemProjetoOtimizada;
  url: string;
  video?: boolean;
  alt: string;
}

/**
 * Grade provisória com capas válidas do novo portfólio. Os links continuam
 * apontando para o perfil até o cliente fornecer as URLs de posts específicos.
 */
export const instagramTiles: InstagramTile[] = projetos
  .slice(0, 8)
  .map((projeto) => ({
    img: projeto.capa,
    url: site.redes.instagram.url,
    alt: `Projeto ${projeto.nome} — Helo Trindade Arquitetura`,
  }));
