"use client";

import { useState } from "react";
import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import { projetos, categoriasFiltro, categoriaLabel } from "@/data/projetos";
import PageHeader from "@/components/PageHeader";
import { site } from "@/config/site";

export default function PortfolioPage() {
  const [filtro, setFiltro] = useState<string>("arquitetonico");

  const filtrados =
    filtro === "todos"
      ? projetos
      : projetos.filter((p) => p.categoria === filtro);

  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Portfólio"
        titulo="Projetos"
        descricao="Uma seleção de projetos que refletem quem vive neles — leitura estética, sensibilidade e rigor técnico."
        center={true}
      />

      {/* Filtros */}
      <section className="px-6 pb-10 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-1 md:gap-8">
          {categoriasFiltro.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFiltro(cat.value)}
              aria-pressed={filtro === cat.value}
              className={`min-h-11 cursor-pointer border-b text-xs uppercase tracking-[0.18em] transition-colors duration-200 md:text-sm md:tracking-[0.2em] ${
                filtro === cat.value
                  ? "border-foreground text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grade */}
      <section className="px-6 pb-16 md:px-12 md:pb-32 lg:px-24">
        <div
          key={filtro}
          className="animate-fade-in mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {filtrados.map((projeto) => (
            <Link
              key={projeto.id}
              href={`/portfolio/${projeto.id}`}
              className="group block"
            >
              <div className="relative aspect-square overflow-hidden bg-marrom">
                <ResponsiveImage
                  imagem={projeto.capa}
                  alt={`${projeto.nome} — projeto de ${categoriaLabel(projeto.categoria).toLowerCase()}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex items-end bg-cafe/0 p-6 transition-colors duration-500 group-hover:bg-cafe/45">
                  <span className="translate-y-3 border-b border-white/50 pb-1 text-xs uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {site.labels.conhecerProjeto}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <h2 className="text-lg tracking-wide">{projeto.nome}</h2>
                <p className="eyebrow mt-1">{categoriaLabel(projeto.categoria)}</p>
              </div>
            </Link>
          ))}
        </div>

        {filtrados.length === 0 && (
          <p className="py-24 text-center text-sm text-muted">
            Nenhum projeto encontrado nesta categoria.
          </p>
        )}
      </section>
    </main>
  );
}
