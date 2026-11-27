import { ArrowUpRight } from "lucide-react";
import { whatsLink } from "@/lib/site";

const situations = [
  { label: "Prisão em flagrante", msg: "Olá, Dr. Thauan. Uma pessoa próxima foi presa em flagrante e preciso de ajuda urgente." },
  { label: "Audiência de custódia", msg: "Olá, Dr. Thauan. Preciso de advogado para uma audiência de custódia." },
  { label: "Intimação para depor", msg: "Olá, Dr. Thauan. Recebi uma intimação para depor na delegacia." },
  { label: "Mandado de prisão", msg: "Olá, Dr. Thauan. Existe um mandado de prisão e preciso de orientação." },
  { label: "Medida protetiva", msg: "Olá, Dr. Thauan. Preciso de orientação sobre uma medida protetiva." },
  { label: "Busca e apreensão", msg: "Olá, Dr. Thauan. Houve uma busca e apreensão e preciso de orientação." },
];

export default function Urgent() {
  return (
    <section aria-labelledby="urgente-heading" className="border-y border-line bg-ink">
      <div className="container grid gap-8 py-12 md:py-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-whats">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whats opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-whats" />
            </span>
            Situação urgente?
          </p>
          <h2 id="urgente-heading" className="mt-3 text-3xl text-text md:text-4xl">
            Em casos criminais, as primeiras horas fazem diferença
          </h2>
          <p className="mt-3 text-text-muted">
            Toque na situação e envie a mensagem pronta pelo WhatsApp. O contato é direto com o advogado.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {situations.map((s) => (
            <li key={s.label}>
              <a
                href={whatsLink(s.msg)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="whatsapp"
                data-cta-source={`urgente-${s.label}`}
                className="group flex min-h-[56px] items-center justify-between gap-3 rounded-medium border border-line bg-grafite-light px-5 py-3 text-[15px] font-medium text-text transition hover:border-whats/60 hover:bg-whats/5"
              >
                {s.label}
                <ArrowUpRight className="h-4 w-4 text-whats transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
