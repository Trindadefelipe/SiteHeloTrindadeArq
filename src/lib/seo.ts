import type { Metadata } from "next";
import { site, pendente } from "@/config/site";
import type { Projeto } from "@/data/projetos";

const baseUrl = site.url.replace(/\/$/, "");

export function rotaCanonica(caminho = "/") {
  if (caminho === "/") return "/";
  return `/${caminho.replace(/^\/+|\/+$/g, "")}/`;
}

export function urlAbsoluta(caminho = "/") {
  const caminhoAbsoluto = caminho.startsWith("/") ? caminho : `/${caminho}`;
  return new URL(caminhoAbsoluto, `${baseUrl}/`).toString();
}

export function criarMetadata({
  titulo,
  descricao,
  caminho,
  imagem = "/og-image.jpg",
  imagemAlt,
  inicio = false,
  tipo = "website",
}: {
  titulo: string;
  descricao: string;
  caminho: string;
  imagem?: string;
  imagemAlt?: string;
  inicio?: boolean;
  tipo?: "website" | "article";
}): Metadata {
  const canonical = rotaCanonica(caminho);
  const tituloSocial = inicio ? titulo : `${titulo} · ${site.nome}`;

  return {
    title: inicio ? { absolute: titulo } : titulo,
    description: descricao,
    alternates: { canonical },
    openGraph: {
      type: tipo,
      locale: "pt_BR",
      siteName: site.nome,
      url: canonical,
      title: tituloSocial,
      description: descricao,
      images: [
        {
          url: imagem,
          width: 1200,
          height: 630,
          alt: imagemAlt ?? tituloSocial,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: tituloSocial,
      description: descricao,
      images: [imagem],
    },
  };
}

export function organizacaoJsonLd() {
  const contato = site.contato;
  const organizacaoId = `${baseUrl}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": organizacaoId,
        name: site.nome,
        alternateName: site.nomeCurto,
        description: site.descricao,
        slogan: site.slogan,
        url: `${baseUrl}/`,
        logo: urlAbsoluta(site.logos.principalEscuro),
        image: urlAbsoluta("/og-image.jpg"),
        sameAs: [site.redes.instagram.url],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Av. Ayrton Senna da Silva, 1055 — Sala 1502",
          addressLocality: "Londrina",
          addressRegion: "PR",
          addressCountry: "BR",
        },
        areaServed: {
          "@type": "City",
          name: "Londrina",
          containedInPlace: {
            "@type": "State",
            name: "Paraná",
          },
        },
        hasMap: contato.mapsUrl,
        ...(!pendente(contato.telefone) ? { telephone: contato.telefone } : {}),
        ...(!pendente(contato.email) ? { email: contato.email } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: site.nome,
        description: site.descricao,
        inLanguage: "pt-BR",
        publisher: { "@id": organizacaoId },
      },
    ],
  };
}

export function breadcrumbJsonLd(
  itens: readonly { nome: string; caminho: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itens.map((item, indice) => ({
      "@type": "ListItem",
      position: indice + 1,
      name: item.nome,
      item: urlAbsoluta(rotaCanonica(item.caminho)),
    })),
  };
}

export function projetoJsonLd(
  projeto: Projeto,
  descricao: string,
  categoria: string
) {
  const url = urlAbsoluta(rotaCanonica(`/portfolio/${projeto.id}`));
  const imagem = urlAbsoluta(`/images/og/projetos/${projeto.id}.jpg`);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: projeto.nome,
    description: descricao,
    url,
    image: imagem,
    inLanguage: "pt-BR",
    creator: { "@id": `${baseUrl}/#organization` },
    isPartOf: { "@id": `${baseUrl}/#website` },
    genre: categoria,
    ...(projeto.localizacao
      ? {
          contentLocation: {
            "@type": "Place",
            name: projeto.localizacao,
          },
        }
      : {}),
    ...(projeto.ano ? { dateCreated: projeto.ano } : {}),
  };
}

export function serializarJsonLd(dados: unknown) {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
