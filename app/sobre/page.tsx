import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { site } from "@/lib/site";
import PageHeader from "@/components/layout/PageHeader";
import Differentials from "@/components/sections/Differentials";
import FinalCta from "@/components/sections/FinalCta";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";

export const metadata: Metadata = {
  title: "Sobre o advogado",
  description:
    "Conheça o Dr. Thauan Pedrozo (OAB/SP 396.342), advogado criminalista formado pela Universidade Santa Cecília, pós-graduado em Direito Processual Penal, com atuação na Baixada Santista.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    type: "profile",
    url: "/sobre",
    locale: "pt_BR",
    siteName: "Dr. Thauan Pedrozo",
    title: "Sobre o Dr. Thauan Pedrozo | Advogado Criminalista",
    description:
      "Advogado criminalista (OAB/SP 396.342) formado pela Universidade Santa Cecília, pós-graduado em Direito Processual Penal.",
  },
};

const timeline = [
  { year: "2017", text: "Bacharel em Direito pela Universidade Santa Cecília, em Santos." },
  { year: "2018–2020", text: "Início da advocacia e atuação prática em Direito Penal na Baixada Santista." },
  { year: "2021", text: "Pós-graduação em Direito do Trabalho." },
  { year: "2022", text: "Pós-graduação em Direito Processual Penal." },
  { year: "Hoje", text: "Advocacia criminal com foco técnico e humano, atendendo toda a região e online." },
];

const values = [
  { title: "Dignidade e respeito", text: "Cada pessoa merece defesa técnica com acolhimento, sem juízo prévio." },
  { title: "Técnica e transparência", text: "Estratégia baseada na lei e na prova, com clareza sobre riscos e caminhos." },
  { title: "Confidencialidade", text: "Sigilo absoluto no trato das informações e decisões do cliente." },
];

export default function SobrePage() {
  return (
    <>
      <PageHeader
        eyebrow="Sobre"
        title="Justiça, estratégia e humanidade na advocacia criminal"
        intro="Atuação técnica e ética para proteger a liberdade, a reputação e os direitos fundamentais de cada cliente."
        crumbs={[
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ]}
      />

      <section className="section pt-0">
        <div className="container grid items-start gap-12 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-[22px] border border-line shadow-card">
            <Image
              src="/images/dr-thauan-about.jpg"
              alt={`${site.name} em sua biblioteca jurídica`}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl text-text md:text-4xl">Quem é {site.name}</h2>
            <div className="mt-5 space-y-4 text-text-muted">
              <p>
                Advogado criminalista inscrito na {site.oab}, com atuação dedicada à Baixada Santista e ao Litoral de
                São Paulo. Sua abordagem une rigor técnico, estratégia e acolhimento, respeitando a singularidade de
                cada caso.
              </p>
              <p>
                O trabalho começa por ouvir o cliente com atenção e explicar, em linguagem clara, cada etapa do
                procedimento. Quando o caso exige urgência, como em flagrantes e pedidos de habeas corpus, as medidas
                são tomadas com agilidade.
              </p>
              <p>
                Além da área criminal, a formação em Direito do Trabalho e a experiência em demandas de família e
                cíveis permitem que o cliente conte com um advogado de confiança para diferentes necessidades.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {site.education.map((e) => (
                <li key={e} className="flex items-start gap-3 text-text/90">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} />
                  {e}
                </li>
              ))}
            </ul>

            <WhatsAppButton source="sobre" className="mt-10">
              Falar com o Dr. Thauan
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section aria-labelledby="trajetoria-heading" className="section bg-grafite-light">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Trajetória</p>
            <h2 id="trajetoria-heading" className="h-section">
              Formação e experiência
            </h2>
            <ol className="relative mt-10 space-y-8 border-l border-gold/25 pl-8">
              {timeline.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-gold bg-grafite-light" />
                  <p className="text-sm font-semibold text-gold">{t.year}</p>
                  <p className="mt-1 text-text/90">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="eyebrow">Valores</p>
            <h2 className="h-section">Em que acredito</h2>
            <ul className="mt-10 space-y-4">
              {values.map((v) => (
                <li key={v.title} className="card bg-grafite">
                  <h3 className="font-serif text-2xl text-text">{v.title}</h3>
                  <p className="mt-2 text-text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Differentials />
      <FinalCta title="Cada caso importa" />
    </>
  );
}
