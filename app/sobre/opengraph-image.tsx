import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Sobre o Dr. Thauan Pedrozo, advogado criminalista";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ kicker: "Sobre o advogado", title: "Justiça, estratégia e humanidade na advocacia criminal" });
}
