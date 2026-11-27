import { Plus } from "lucide-react";
import type { Faq as FaqItem } from "@/lib/areas";
import { JsonLd, faqSchema } from "@/components/seo/JsonLd";

type Props = { faqs: FaqItem[]; title?: string };

export default function Faq({ faqs, title = "Perguntas frequentes" }: Props) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section">
      <JsonLd data={faqSchema(faqs)} />
      <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-heading" className="h-section">
            {title}
          </h2>
          <p className="lead">
            Respostas gerais e informativas. Cada caso tem particularidades: para uma orientação sobre a sua situação,
            fale com o advogado.
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <details key={f.q} className="group py-2" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-serif text-xl text-text marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-45" />
              </summary>
              <p className="pb-5 pr-8 text-text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
