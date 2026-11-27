import { areas, getArea } from "@/lib/areas";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Dr. Thauan Pedrozo — Áreas de atuação";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = getArea(slug) ?? areas[0];
  return renderOg({
    kicker: area.featured ? "Advogado criminalista" : area.name,
    title: area.ogTitle ?? area.h1,
  });
}
