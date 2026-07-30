import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projetos } from "@/data/projetos";

// Exigido pelo `output: export` (Hostinger estático): gera o arquivo no build.
export const dynamic = "force-static";

/**
 * Gera /sitemap.xml no build (compatível com `output: export`).
 * URLs com barra final para casar com `trailingSlash: true`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const url = (rota: string) => `${base}${rota}/`;
  const ultimaAtualizacao = new Date("2026-07-30T00:00:00-03:00");

  const paginas: MetadataRoute.Sitemap = [
    { url: url(""), lastModified: ultimaAtualizacao },
    { url: url("/portfolio"), lastModified: ultimaAtualizacao },
    { url: url("/sobre"), lastModified: ultimaAtualizacao },
    { url: url("/equipe"), lastModified: ultimaAtualizacao },
    { url: url("/contato"), lastModified: ultimaAtualizacao },
  ];

  const projetosUrls: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: url(`/portfolio/${p.id}`),
    lastModified: ultimaAtualizacao,
    images: [`${base}/images/og/projetos/${p.id}.jpg`],
  }));

  return [...paginas, ...projetosUrls];
}
