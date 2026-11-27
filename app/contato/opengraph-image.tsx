import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Fale com o Dr. Thauan Pedrozo pelo WhatsApp";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Contato", title: "Fale com o advogado agora pelo WhatsApp" });
}
