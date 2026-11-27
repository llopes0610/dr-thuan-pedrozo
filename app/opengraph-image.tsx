import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Dr. Thauan Pedrozo — Advogado Criminalista em Praia Grande e Baixada Santista";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    kicker: "Advogado criminalista",
    title: "Defesa criminal com estratégia, sigilo e resposta rápida",
  });
}
