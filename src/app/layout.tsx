import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InstagramSection from "@/components/InstagramSection";
import CookieBanner from "@/components/CookieBanner";
import { site } from "@/config/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nome} — ${site.slogan}`,
    template: `%s · ${site.nome}`,
  },
  description: site.descricao,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={zalando.variable}>
      <body>
        <Header />
        {children}
        <InstagramSection />
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
