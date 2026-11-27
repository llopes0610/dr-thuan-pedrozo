import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function Regions() {
  return (
    <section aria-labelledby="regioes-heading" className="section border-y border-line bg-ink">
      <div className="container grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">Onde atendemos</p>
          <h2 id="regioes-heading" className="h-section">
            Advogado criminalista na Baixada Santista e Litoral de SP
          </h2>
          <p className="lead">
            Atuação em delegacias, fóruns e audiências de custódia de toda a região, com base em {site.mainCity}.
            Para outras cidades do Estado de São Paulo, o atendimento pode ser feito online.
          </p>
        </div>

        <ul className="flex flex-wrap gap-3">
          {site.cities.map((c) => (
            <li
              key={c}
              className="flex items-center gap-2 rounded-full border border-line bg-grafite-light px-4 py-2.5 text-sm text-text/90"
            >
              <MapPin className="h-4 w-4 text-gold" strokeWidth={1.75} />
              {c}
            </li>
          ))}
          <li className="flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm text-gold-soft">
            + Atendimento online
          </li>
        </ul>
      </div>
    </section>
  );
}
