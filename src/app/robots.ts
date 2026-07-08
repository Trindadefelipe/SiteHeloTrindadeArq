import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Exigido pelo `output: export` (Hostinger estático): gera o arquivo no build.
export const dynamic = "force-static";

/**
 * Gera /robots.txt no build. Libera todo o site e aponta para o sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
