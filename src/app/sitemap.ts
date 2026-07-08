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

  const paginas: MetadataRoute.Sitemap = [
    { url: url(""), changeFrequency: "monthly", priority: 1.0 },
    { url: url("/portfolio"), changeFrequency: "monthly", priority: 0.9 },
    { url: url("/sobre"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/equipe"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/contato"), changeFrequency: "yearly", priority: 0.7 },
    { url: url("/privacidade"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const projetosUrls: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: url(`/portfolio/${p.id}`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...paginas, ...projetosUrls];
}
