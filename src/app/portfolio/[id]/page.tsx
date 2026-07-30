import type { Metadata } from "next";
import Link from "next/link";
import { projetos, categoriaLabel } from "@/data/projetos";
import Reveal from "@/components/Reveal";
import GaleriaProjeto from "@/components/GaleriaProjeto";
import ResponsiveImage from "@/components/ResponsiveImage";
import JsonLd from "@/components/JsonLd";
import {
  breadcrumbJsonLd,
  criarMetadata,
  projetoJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return projetos.map((projeto) => ({ id: projeto.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const projeto = projetos.find((p) => p.id === id);
  if (!projeto) return { title: "Projeto" };
  const categoria = categoriaLabel(projeto.categoria);
  const descricao =
    projeto.descricao ??
    `${projeto.nome} é um projeto de ${categoria.toLowerCase()} que integra o portfólio da Helo Trindade Arquitetura.`;

  return criarMetadata({
    titulo: `${projeto.nome} — ${categoria}`,
    descricao,
    caminho: `/portfolio/${projeto.id}/`,
    imagem: `/images/og/projetos/${projeto.id}.jpg`,
    imagemAlt: `${projeto.nome}, projeto de ${categoria.toLowerCase()}`,
    tipo: "article",
  });
}

export default async function ProjetoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projeto = projetos.find((p) => p.id === id);

  if (!projeto) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-4 text-3xl md:text-4xl">Projeto não encontrado</h1>
        <p className="mb-8 text-sm text-muted">
          O projeto que você procura não existe ou foi removido.
        </p>
        <Link
          href="/portfolio"
          className="border-b border-foreground pb-1 text-sm uppercase tracking-widest transition-colors hover:text-muted"
        >
          Voltar ao Portfólio
        </Link>
      </main>
    );
  }

  // "Confira Também": prioriza mesma categoria, completa com os demais
  const relacionados = [
    ...projetos.filter((p) => p.id !== projeto.id && p.categoria === projeto.categoria),
    ...projetos.filter((p) => p.id !== projeto.id && p.categoria !== projeto.categoria),
  ].slice(0, 2);

  const temFicha = projeto.localizacao || projeto.metragem || projeto.ano;
  const categoria = categoriaLabel(projeto.categoria);
  const descricao =
    projeto.descricao ??
    `${projeto.nome} é um projeto de ${categoria.toLowerCase()} que integra o portfólio da Helo Trindade Arquitetura.`;

  return (
    <main className="min-h-screen">
      <JsonLd dados={projetoJsonLd(projeto, descricao, categoria)} />
      <JsonLd
        dados={breadcrumbJsonLd([
          { nome: "Home", caminho: "/" },
          { nome: "Portfólio", caminho: "/portfolio/" },
          { nome: projeto.nome, caminho: `/portfolio/${projeto.id}/` },
        ])}
      />
      {/* Hero */}
      <div className="relative h-[52svh] min-h-80 w-full md:h-[60svh]">
        <ResponsiveImage
          imagem={projeto.destaque}
          alt={`${projeto.nome} — projeto de ${categoria.toLowerCase()}`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      <section className="px-6 py-12 md:px-12 md:py-24 lg:px-24">
        <div className="mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Você está aqui"
            className="mb-8 text-[0.6875rem] uppercase tracking-[0.14em] text-muted sm:text-xs sm:tracking-[0.18em]"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-muted/50">/</li>
              <li>
                <Link href="/portfolio" className="transition-colors hover:text-foreground">
                  Portfólio
                </Link>
              </li>
              <li aria-hidden className="text-muted/50">/</li>
              <li aria-current="page" className="text-foreground">
                {projeto.nome}
              </li>
            </ol>
          </nav>

          {/* Título */}
          <Reveal className="mb-10 md:mb-12">
            <p className="eyebrow mb-3">{categoria}</p>
            <h1 className="text-4xl tracking-wide md:text-5xl lg:text-6xl">
              {projeto.nome}
            </h1>
          </Reveal>

          {/* Ficha técnica (só se houver dados) */}
          {temFicha && (
            <div className="mb-12 grid grid-cols-1 gap-6 border-b border-border pb-12 sm:grid-cols-2 md:mb-16 md:grid-cols-4 md:gap-8 md:pb-16">
              {projeto.localizacao && (
                <div>
                  <p className="eyebrow mb-2">Localização</p>
                  <p className="text-sm">{projeto.localizacao}</p>
                </div>
              )}
              {projeto.metragem && (
                <div>
                  <p className="eyebrow mb-2">Metragem</p>
                  <p className="text-sm">{projeto.metragem}</p>
                </div>
              )}
              {projeto.ano && (
                <div>
                  <p className="eyebrow mb-2">Ano</p>
                  <p className="text-sm">{projeto.ano}</p>
                </div>
              )}
            </div>
          )}

          {/* Descrição */}
          <Reveal className="mb-14 max-w-2xl md:mb-20">
            <h2 className="mb-6 text-2xl tracking-wide md:text-3xl">Sobre o projeto</h2>
            <p className="text-sm leading-relaxed text-muted md:text-base">
              {descricao}
            </p>
          </Reveal>

          {/* Galeria masonry + lightbox */}
          <div className="mb-16 md:mb-24">
            <Reveal className="mb-8">
              <h2 className="text-2xl tracking-wide md:text-3xl">Galeria</h2>
            </Reveal>
            <GaleriaProjeto imagens={projeto.galeria} nome={projeto.nome} />
          </div>

          {/* Confira Também */}
          {relacionados.length > 0 && (
            <div className="border-t border-border pt-16">
              <Reveal className="mb-10 text-center">
                <p className="eyebrow mb-3">Continue explorando</p>
                <h2 className="text-2xl tracking-wide md:text-3xl">Confira Também</h2>
              </Reveal>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relacionados.map((p, i) => (
                  <Reveal key={p.id} delay={i * 100}>
                    <Link href={`/portfolio/${p.id}`} className="group block">
                      <div className="relative aspect-[4/3] overflow-hidden bg-marrom">
                        <ResponsiveImage
                          imagem={p.capa}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-cafe/0 transition-colors duration-500 group-hover:bg-cafe/40" />
                      </div>
                      <h3 className="mt-4 text-lg tracking-wide">{p.nome}</h3>
                      <p className="eyebrow mt-1">{categoriaLabel(p.categoria)}</p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
