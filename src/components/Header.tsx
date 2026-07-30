"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      setScrolled(window.scrollY > 50);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // trava o scroll do corpo com o menu mobile aberto
  useEffect(() => {
    if (!menuOpen) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // fecha o menu ao navegar
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(href + "/");

  // páginas com hero escuro no topo (home e página de projeto) começam
  // com o header transparente; as demais começam sólidas (fundo claro).
  const hasHero = pathname === "/" || /^\/portfolio\/[^/]+\/?$/.test(pathname);
  // header sólido = fora de página com hero, OU rolado, OU menu aberto
  const solid = !hasHero || scrolled || menuOpen;

  return (
    <>
    <header
      className={`safe-header fixed left-0 top-0 z-50 w-full transition-colors duration-150 ease-out ${
        solid ? "bg-background" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 md:px-12">
        {/* Logo — wordmark oficial (claro sobre o hero, escuro ao rolar) */}
        <Link href="/" className="relative z-50 flex min-h-11 items-center" aria-label={`${site.nome} — início`}>
          <Image
            src={solid ? site.logos.principalEscuro : site.logos.principalClaro}
            alt={site.nome}
            width={297}
            height={66}
            className="h-7 w-auto md:h-8"
            priority
          />
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {site.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-[family-name:var(--font-body)] text-xs tracking-[0.2em] uppercase transition-colors duration-150 hover:opacity-60 ${
                solid ? "text-foreground" : "text-white"
              }`}
            >
              <span className={isActive(link.href) ? "border-b border-current pb-1" : ""}>
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        {/* Botão hambúrguer (mobile) */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="touch-target relative z-50 flex flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-[1.5px] w-6 transition-all duration-200 ${
                solid ? "bg-foreground" : "bg-white"
              } ${
                menuOpen && i === 0 ? "rotate-45 translate-y-[4.5px]" : ""
              } ${menuOpen && i === 1 ? "opacity-0" : ""} ${
                menuOpen && i === 2 ? "-rotate-45 -translate-y-[4.5px]" : ""
              }`}
            />
          ))}
        </button>
      </div>
    </header>

      {/* Menu mobile em tela cheia (irmão do header: cobre a viewport,
          não fica preso ao containing block do backdrop-blur) */}
      <div
        id="menu-mobile"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`mobile-menu-viewport safe-menu fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-background transition-all duration-200 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-3">
          {site.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-11 items-center px-4 font-[family-name:var(--font-heading)] text-2xl tracking-wide transition-colors duration-200 hover:text-muted sm:text-3xl ${
                isActive(link.href) ? "text-muted" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          href={site.redes.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow mt-4 flex min-h-11 items-center px-4 transition-colors hover:text-foreground"
        >
          {site.redes.instagram.handle}
        </a>
      </div>
    </>
  );
}
