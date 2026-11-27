import Link from "next/link";
import {
  ArrowRight,
  BadgeAlert,
  Car,
  FileSearch,
  Gavel,
  HeartHandshake,
  Landmark,
  Pill,
  Scale,
  ScrollText,
  Wallet,
} from "lucide-react";
import { criminalServices } from "@/lib/areas";

const icons = [BadgeAlert, Scale, Landmark, FileSearch, Pill, Wallet, HeartHandshake, Gavel, Car, ScrollText];

type Props = { headingLevel?: "h2" | "h3"; showLink?: boolean };

export default function CriminalServices({ showLink = true }: Props) {
  return (
    <section id="criminal" aria-labelledby="criminal-heading" className="section">
      <div className="container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Área principal</p>
            <h2 id="criminal-heading" className="h-section">
              Advocacia criminal em todas as fases
            </h2>
            <p className="lead">
              Da delegacia aos tribunais: defesa técnica construída a partir da prova, com acompanhamento próximo e
              comunicação clara em cada etapa.
            </p>
          </div>
          {showLink && (
            <Link
              href="/areas/penal"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-soft"
            >
              Ver página de Direito Criminal <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {criminalServices.map((s, i) => {
            const Icon = icons[i] ?? Scale;
            return (
              <li key={s.title} className="card card-hover">
                <Icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-xl text-text">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
