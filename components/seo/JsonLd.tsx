import { site } from "@/lib/site";
import type { Faq } from "@/lib/areas";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const orgId = `${site.url}/#escritorio`;
export const personId = `${site.url}/#advogado`;

/** Escritório (LegalService) + advogado (Person) — vai no layout, em todas as páginas. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LegalService", "LocalBusiness"],
        "@id": orgId,
        name: `${site.name} — ${site.title}`,
        url: site.url,
        image: `${site.url}/images/dr-thauan.jpg`,
        logo: `${site.url}/icon.svg`,
        email: site.email,
        ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
        priceRange: "Consulte",
        address: {
          "@type": "PostalAddress",
          addressLocality: site.mainCity,
          addressRegion: site.state,
          addressCountry: "BR",
        },
        areaServed: site.cities.map((c) => ({ "@type": "City", name: c })),
        knowsAbout: [
          "Direito Penal",
          "Direito Processual Penal",
          "Direito do Trabalho",
          "Direito de Família",
          "Direito do Consumidor",
        ],
        sameAs: [site.instagram],
        founder: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.fullName,
        jobTitle: site.title,
        image: `${site.url}/images/dr-thauan-about.jpg`,
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Santa Cecília" },
        worksFor: { "@id": orgId },
        sameAs: [site.instagram],
      },
    ],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
