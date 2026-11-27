/**
 * Configuração central do site.
 * Tudo que é dado do escritório (nome, OAB, contatos, cidades) fica aqui,
 * para não haver informação divergente espalhada pelas páginas.
 */

export const site = {
  name: "Dr. Thauan Pedrozo",
  fullName: "Thauan Pedrozo",
  title: "Advogado Criminalista",
  oab: "OAB/SP 396.342",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://thauanpedrozo.adv.br").replace(/\/$/, ""),
  email: "contato@thauanpedrozo.adv.br",
  instagram: "https://www.instagram.com/pedrozoadv/",
  instagramHandle: "@pedrozoadv",
  /** Somente dígitos, com DDI + DDD. Ex.: 5513999999999 */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "5513988640545").replace(/\D/g, ""),
  region: "Baixada Santista e Litoral de SP",
  mainCity: "Praia Grande",
  state: "SP",
  cities: [
    "Praia Grande",
    "Santos",
    "São Vicente",
    "Guarujá",
    "Cubatão",
    "Mongaguá",
    "Itanhaém",
    "Peruíbe",
    "Bertioga",
  ],
  education: [
    "Bacharel em Direito — Universidade Santa Cecília (2017)",
    "Pós-graduação em Direito Processual Penal",
    "Pós-graduação em Direito do Trabalho",
  ],
} as const;

export const defaultWhatsMessage =
  "Olá, Dr. Thauan. Vim pelo site e gostaria de atendimento jurídico.";

/** Link do WhatsApp com mensagem pré-preenchida. */
export function whatsLink(message: string = defaultWhatsMessage) {
  const text = encodeURIComponent(message);
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/** Telefone formatado para exibição: +55 (13) 99999-9999 */
export function formattedPhone() {
  const d = site.whatsapp;
  if (d.length < 12) return "";
  const ddd = d.slice(2, 4);
  const rest = d.slice(4);
  const split = rest.length - 4;
  return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
}
