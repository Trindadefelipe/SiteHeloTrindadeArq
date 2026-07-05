import type { NextConfig } from "next";

/**
 * Configuração para publicação ESTÁTICA na Hostinger (hospedagem compartilhada).
 * `next build` gera a pasta `/out` com HTML/CSS/JS/imagens prontos para upload
 * via Gerenciador de Arquivos ou FTP — sem necessidade de Node no servidor.
 */
const nextConfig: NextConfig = {
  // Gera site 100% estático em /out
  output: "export",

  // Sem servidor de otimização de imagem no host estático:
  // next/image serve os arquivos como estão (usamos fotos já dimensionadas).
  images: {
    unoptimized: true,
  },

  // Cada rota vira /rota/index.html — servível pelo Apache da Hostinger
  // sem regras de rewrite, e evita links quebrados com barra final.
  trailingSlash: true,
};

export default nextConfig;
