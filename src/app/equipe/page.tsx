import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import BrandPlaceholder from "@/components/BrandPlaceholder";
import { equipe } from "@/data/equipe";
import { pendente } from "@/config/site";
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
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 md:gap-12 lg:grid-cols-3">
          {equipe.map((membro, i) => (
            <Reveal key={membro.nome} delay={(i % 3) * 100}>
              {pendente(membro.foto) ? (
                <BrandPlaceholder
                  className="aspect-[3/4] w-full"
                  label={`Foto de ${membro.nome}`}
                />
              ) : (
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={membro.foto}
                    alt={membro.nome}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              )}
              <h2 className="mt-5 text-2xl tracking-wide">{membro.nome}</h2>
              <p className="eyebrow mt-1">{membro.cargo}</p>
              {membro.bio && (
                <p className="mt-3 text-sm leading-relaxed text-muted">{membro.bio}</p>
              )}
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
