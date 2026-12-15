import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { equipe } from "@/data/equipe";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = criarMetadata({
  titulo: "Equipe",
  descricao:
    "Conheça a equipe da H.Trindade Arquitetura: direção criativa, gestão e desenvolvimento técnico de projetos de arquitetura e interiores em Londrina.",
  caminho: "/equipe/",
});

export default function EquipePage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Quem faz"
        titulo="Equipe"
        descricao="Uma estrutura criativa e técnica onde cada projeto recebe leitura individual, profundidade estética e alto rigor de execução."
        center
      />

      <section className="px-6 pb-24 md:px-12 md:pb-32 lg:px-24">
        <div className="mx-auto max-w-6xl">
          {/* Foto única da equipe, centralizada (mesma imagem da seção Sobre) */}
          <Reveal>
            <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden bg-marrom md:max-w-md">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/images/sobre/helo-trindade-480.avif 480w, /images/sobre/helo-trindade-960.avif 960w, /images/sobre/helo-trindade-1600.avif 1600w"
                  sizes="(max-width: 768px) 90vw, 448px"
                />
                <source
                  type="image/webp"
                  srcSet="/images/sobre/helo-trindade-480.webp 480w, /images/sobre/helo-trindade-960.webp 960w, /images/sobre/helo-trindade-1600.webp 1600w"
                  sizes="(max-width: 768px) 90vw, 448px"
                />
                <img
                  src="/images/sobre/helo-trindade-960.webp"
                  alt="Equipe da H.Trindade Arquitetura"
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </picture>
            </div>
          </Reveal>

          {/* Textos em linha: três colunas a partir de telas médias */}
          <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
            {equipe.map((membro, i) => (
              <Reveal key={membro.nome} delay={i * 100}>
                <h2 className="text-2xl tracking-wide">{membro.nome}</h2>
                <p className="eyebrow mt-1">{membro.cargo}</p>
                {membro.bio && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{membro.bio}</p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
