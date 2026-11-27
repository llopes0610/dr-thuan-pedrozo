import Image from "next/image";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { site } from "@/lib/site";

export default function AboutPreview() {
  return (
    <section aria-labelledby="sobre-heading" className="section">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-square overflow-hidden rounded-[22px] border border-line shadow-card">
            <Image
              src="/images/dr-thauan-about.jpg"
              alt={`${site.name} em sua biblioteca jurídica`}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 -top-4 rounded-full border border-gold/40 bg-ink px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold sm:-right-4">
            Formado em 2017
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow">Quem conduz a sua defesa</p>
          <h2 id="sobre-heading" className="h-section">
            {site.name}
          </h2>
          <p className="lead">
            Advogado criminalista com atuação dedicada à Baixada Santista. Trabalha com uma abordagem que une rigor
            técnico, estratégia e acolhimento: o cliente é ouvido, entende cada etapa do processo e tem sua defesa
            conduzida com ética e transparência.
          </p>

          <ul className="mt-8 space-y-3">
            {site.education.map((e) => (
              <li key={e} className="flex items-start gap-3 text-text/90">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.75} />
                {e}
              </li>
            ))}
          </ul>

          <Link href="/sobre" className="btn-outline mt-10">
            Conheça a trajetória
          </Link>
        </div>
      </div>
    </section>
  );
}
