import { whatsLink } from "./site";

/** Mantido por compatibilidade com /api/ai. */
export function buildWhatsAppLink(text: string) {
  return whatsLink(text);
}
