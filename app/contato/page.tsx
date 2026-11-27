import type { Metadata } from "next";
import { Instagram, Mail, MapPin } from "lucide-react";
import { formattedPhone, site, whatsLink } from "@/lib/site";
import PageHeader from "@/components/layout/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import WhatsAppIcon from "@/components/whatsapp/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Contato | Advogado Criminalista em Praia Grande",
  description:
    "Fale com o Dr. Thauan Pedrozo, advogado criminalista em Praia Grande e Baixada Santista. Atendimento pelo WhatsApp para flagrante, custódia, inquérito e demais casos.",
  alternates: { canonical: "/contato" },
  openGraph: {
    type: "website",
    url: "/contato",
    locale: "pt_BR",
    siteName: "Dr. Thauan Pedrozo",
    title: "Fale com o Dr. Thauan Pedrozo | Advogado Criminalista",
    description: "Atendimento pelo WhatsApp para flagrante, custódia, inquérito e demais casos na Baixada Santista.",
  },
};

type Props = { searchParams: Promise<{ ok?: string }> };

export default async function ContatoPage({ searchParams }: Props) {
  const { ok } = await searchParams;
  const phone = formattedPhone();

  const channels = [
    {
      icon: <WhatsAppIcon className="h-5 w-5 text-whats" />,
      label: "WhatsApp",
      value: phone || "Toque para conversar",
      href: whatsLink(),
      external: true,
    },
    { icon: <Mail className="h-5 w-5 text-gold" />, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    {
      icon: <Instagram className="h-5 w-5 text-gold" />,
      label: "Instagram",
      value: site.instagramHandle,
      href: site.instagram,
      external: true,
    },
    { icon: <MapPin className="h-5 w-5 text-gold" />, label: "Atendimento", value: `${site.region} e online` },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Fale com o advogado"
        intro="Em casos criminais, o tempo é determinante. O caminho mais rápido é o WhatsApp; se preferir, use o formulário. Todas as informações são tratadas com sigilo."
        crumbs={[
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ]}
      />

      <section className="section pt-0">
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <ul className="grid content-start gap-3">
            {channels.map((c) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-grafite">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.14em] text-text-muted">{c.label}</span>
                    <span className="block break-words text-text">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="card card-hover flex items-center gap-4 p-4"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card flex items-center gap-4 p-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <ContactForm sent={ok === "1" || ok === "true"} />
        </div>
      </section>
    </>
  );
}
