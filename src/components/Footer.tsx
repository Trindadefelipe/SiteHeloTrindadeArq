import Link from "next/link";
import Image from "next/image";
import ResponsiveImage from "@/components/ResponsiveImage";
import { site, pendente } from "@/config/site";
import { projetos } from "@/data/projetos";
import { InstagramIcon } from "@/components/icons";

export default function Footer() {
  const recentes = projetos.slice(0, 4);
  const ano = new Date().getFullYear();
  const c = site.contato;

  return (
    <footer className="defer-render bg-surface-dark text-algodao/70">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Marca */}
        <div className="flex flex-col items-center text-center gap-5 pb-14 border-b border-algodao/10">
          <Image
            src={site.logos.principalClaro}
            alt={site.nome}
            width={297}
            height={66}
            className="h-9 w-auto"
          />
          <p className="mx-auto w-full max-w-md text-center text-sm text-algodao/60">
            {site.slogan}
          </p>
          <a
            href={site.redes.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${site.redes.instagram.handle}`}
            className="touch-target mt-1 flex items-center justify-center text-algodao/70 transition-colors hover:text-algodao"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        </div>

        {/* Colunas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-14">
          {/* Menu */}
          <nav aria-label="Rodapé — navegação">
            <h3 className="font-[family-name:var(--font-body)] text-xs tracking-[0.2em] uppercase text-algodao/50 mb-6">Menu</h3>
            <ul className="flex flex-col">
              {site.nav.map((link) => (
                <li key={link.href}>
                  {link.href === "/" ? (
                    <a
                      href="/"
                      className="flex min-h-11 items-center text-sm text-algodao/70 transition-colors hover:text-algodao"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center text-sm text-algodao/70 transition-colors hover:text-algodao"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Projetos Recentes */}
          <div>
            <h3 className="font-[family-name:var(--font-body)] text-xs tracking-[0.2em] uppercase text-algodao/50 mb-6">Projetos Recentes</h3>
            <ul className="flex flex-col gap-4">
              {recentes.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/portfolio/${p.id}`}
                    className="group flex items-center gap-3"
                  >
                    <span className="relative h-12 w-12 flex-none overflow-hidden bg-marrom">
                      <ResponsiveImage
                        imagem={p.capa}
                        alt={p.nome}
                        fill
                        sizes="48px"
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                    </span>
                    <span className="text-sm text-algodao/70 group-hover:text-algodao transition-colors">
                      {p.nome}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-[family-name:var(--font-body)] text-xs tracking-[0.2em] uppercase text-algodao/50 mb-6">Contato</h3>
            <div className="flex flex-col gap-3 text-sm text-algodao/70">
              <p>{c.endereco}</p>
              {!pendente(c.telefone) && (
                <a href={`tel:${c.telefone.replace(/\D/g, "")}`} className="flex min-h-11 items-center transition-colors hover:text-algodao">
                  {c.telefone}
                </a>
              )}
              {!pendente(c.email) && (
                <a href={`mailto:${c.email}`} className="flex min-h-11 items-center break-all transition-colors hover:text-algodao">
                  {c.email}
                </a>
              )}
              <a
                href={site.redes.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center transition-colors hover:text-algodao"
              >
                {site.redes.instagram.handle}
              </a>
              <Link
                href="/contato"
                className="mt-2 inline-flex min-h-11 w-fit items-center border-b border-algodao/40 text-algodao transition-colors hover:border-algodao"
              >
                Entrar em contato
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-algodao/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-3 px-6 py-6 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:px-12">
          <p className="text-center text-xs tracking-wide text-algodao/40 sm:col-start-2">
            © {ano} {site.footer.copyright} — Todos os direitos reservados
          </p>
          {!pendente(site.footer.creditoDesenvolvimento) && (
            <p className="text-center text-xs text-algodao/40 sm:col-start-3 sm:justify-self-end sm:text-right">
              {site.footer.creditoDesenvolvimento}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
