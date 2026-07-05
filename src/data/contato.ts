/**
 * Compatibilidade: mantém o objeto `contato` usado por componentes antigos,
 * porém agora DERIVADO da config central (src/config/site.ts).
 * Edite os valores em src/config/site.ts — não aqui.
 */
import { site } from "@/config/site";

export const contato = {
  telefone: site.contato.telefone,
  email: site.contato.email,
  endereco: site.contato.endereco,
  instagram: site.redes.instagram.handle,
  instagramUrl: site.redes.instagram.url,
  whatsapp: site.contato.whatsapp,
};
