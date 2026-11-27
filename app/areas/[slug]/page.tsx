import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { areas, getArea } from "@/lib/areas";
import { site } from "@/lib/site";
import PageHeader from "@/components/layout/PageHeader";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";
import Urgent from "@/components/sections/Urgent";
import CriminalServices from "@/components/sections/CriminalServices";
import Process from "@/components/sections/Process";
import OtherAreas from "@/components/sections/OtherAreas";
import Regions from "@/components/sections/Regions";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { JsonLd, orgId } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  const path = `/areas/${area.slug}`;
  return {
    title: area.seoTitle,
    description: area.seoDescription,
    keywords: area.keywords,
    alternates: { canonical: path },
    openGraph: {
      title: `${area.seoTitle} | ${site.name}`,
      description: area.seoDescription,
      url: path,
      type: "website",
      locale: "pt_BR",
      images: [{ url: "/images/dr-thauan.jpg", width: 694, height: 981, alt: site.name }],
    },
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const isCriminal = area.slug === "penal";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: area.name,
          serviceType: area.name,
          description: area.seoDescription,
          provider: { "@id": orgId },
          areaServed: site.cities.map((c) => ({ "@type": "City", name: c })),
          url: `${site.url}/areas/${area.slug}`,
        }}
      />

      <PageHeader
        eyebrow={isCriminal ? "Especialidade do escritório" : "Área de atuação"}
        title={area.h1}
        intro={area.intro}
        crumbs={[
          { name: "Início", path: "/" },
          { name: "Áreas de atuação", path: "/#areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton source={`area-${area.slug}`} message={area.whatsMessage}>
            Falar com o advogado
          </WhatsAppButton>
        </div>
      </PageHeader>

      {isCriminal ? (
        <>
          <Urgent />
          <CriminalServices showLink={false} />
          <Process />
        </>
      ) : (
        <section aria-labelledby="servicos-heading" className="section">
          <div className="container">
            <p className="eyebrow">{area.name}</p>
            <h2 id="servicos-heading" className="h-section">
              Principais atendimentos
            </h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {area.services.map((s) => (
                <li key={s.title} className="card card-hover">
                  <CheckCircle2 className="h-6 w-6 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-4 font-serif text-xl text-text">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq faqs={area.faqs} title={`Dúvidas sobre ${area.name}`} />
      <OtherAreas exclude={area.slug} />
      {isCriminal && <Regions />}
      <div className="pt-16 md:pt-24">
        <FinalCta message={area.whatsMessage} />
      </div>
    </>
  );
}
