import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InstagramSection from "@/components/InstagramSection";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/config/site";
import { organizacaoJsonLd } from "@/lib/seo";
import "./globals.css";

/**
 * Tipografia oficial da marca: Zalando Sans SemiExpanded (licença OFL).
 * Auto-hospedada via next/font/local — compatível com export estático
 * (Hostinger), sem depender do Google Fonts em runtime.
 */
const zalando = localFont({
  src: [
    {
      path: "../fonts/ZalandoSansSemiExpanded-VariableFont_wght.ttf",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../fonts/ZalandoSansSemiExpanded-Italic-VariableFont_wght.ttf",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-brand",
  display: "swap",
});

const tituloPadrao = `${site.nome} — ${site.slogan}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: tituloPadrao,
    template: `%s · ${site.nome}`,
  },
  description: site.descricao,
  keywords: [
    "arquitetura",
    "arquitetura de interiores",
    "arquitetura autoral",
    "alto padrão",
    "projetos residenciais",
    "design de interiores",
    "Londrina",
    site.nome,
  ],
  authors: [{ name: site.nome }],
  creator: site.nome,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    url: "/",
    title: tituloPadrao,
    description: site.descricao,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: tituloPadrao,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: tituloPadrao,
    description: site.descricao,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={zalando.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          id="cookie-consent-state"
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("ht-cookie-consent")){document.documentElement.dataset.cookieConsent="accepted"}}catch{}`,
          }}
        />
      </head>
      <body>
        <JsonLd dados={organizacaoJsonLd()} />
        <Header />
        {children}
        <InstagramSection />
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
