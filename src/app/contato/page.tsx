import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContatoForm from "@/components/ContatoForm";
import { site, pendente } from "@/config/site";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { criarMetadata } from "@/lib/seo";

export const metadata: Metadata = criarMetadata({
  titulo: "Contato",
  descricao:
    "Fale com a H.Trindade Arquitetura em Londrina e conte sobre seu projeto residencial, comercial ou de interiores. Consulte endereço e canais de atendimento.",
  caminho: "/contato/",
});

const c = site.contato;

const whatsappLink = `https://api.whatsapp.com/send?phone=${c.whatsapp}&text=${encodeURIComponent(
  c.whatsappMensagem
)}`;

export default function ContatoPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Vamos conversar"
        titulo="Contato"
        descricao="Conte sobre o seu projeto. Toda boa arquitetura começa por uma escuta atenta — do seu tempo, do seu espaço e da forma como você quer viver."
        center={true}
      />

      <section className="px-6 pb-16 md:px-12 md:pb-32 lg:px-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-2 md:gap-20">
          {/* Canais e localização */}
          <Reveal direction="left">
            <div className="space-y-10">
              <div>
                <p className="eyebrow mb-4">Canais</p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center gap-2 font-medium text-foreground transition-colors hover:text-muted"
                    >
                      <WhatsappIcon className="h-4 w-4 text-accent" />
                      {c.telefone} (WhatsApp)
                    </a>
                  </li>
                  {!pendente(c.email) && (
                    <li>
                      <a
                        href={`mailto:${c.email}`}
                        className="flex min-h-11 items-center break-all transition-colors hover:text-muted"
                      >
                        {c.email}
                      </a>
                    </li>
                  )}
                  <li>
                    <a
                      href={site.redes.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-muted"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      {site.redes.instagram.handle}
                    </a>
                  </li>
                </ul>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 items-center gap-2 bg-foreground px-6 py-3 text-xs uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
                >
                  <WhatsappIcon className="h-4 w-4" />
                  Conversar no WhatsApp
                </a>
              </div>

              <div>
                <p className="eyebrow mb-4">Localização</p>
                <p className="text-sm leading-relaxed text-muted">{c.endereco}</p>
                {!pendente(c.mapsUrl) && (
                  <a
                    href={c.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir o endereço do escritório no Google Maps"
                    className="mt-3 inline-flex min-h-11 items-center border-b border-foreground text-xs uppercase tracking-[0.2em] transition-colors hover:text-muted"
                  >
                    Como chegar →
                  </a>
                )}
                {!pendente(c.mapsEmbed) ? (
                  <div className="mt-6 aspect-[4/3] w-full overflow-hidden bg-fendi/20 sm:aspect-video">
                    <iframe
                      src={c.mapsEmbed}
                      title={`Mapa do escritório — ${c.endereco}`}
                      className="h-full w-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div className="mt-6 flex aspect-video w-full items-center justify-center bg-fendi/20 text-xs uppercase tracking-[0.18em] text-muted">
                    Mapa em breve
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Formulário */}
          <Reveal direction="right">
            <ContatoForm
              endpoint={pendente(site.formulario.endpoint) ? null : site.formulario.endpoint}
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
