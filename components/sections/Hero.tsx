import Image from "next/image";
import Link from "next/link";
import { Lock, MonitorSmartphone, Siren } from "lucide-react";
import { site } from "@/lib/site";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";

const trust = [
  { icon: Siren, text: "Atuação em casos urgentes" },
  { icon: Lock, text: "Sigilo profissional absoluto" },
  { icon: MonitorSmartphone, text: "Atendimento presencial e online" },
];

export default function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16 md:-mt-20 md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 85% 10%, rgba(201,165,90,.14), transparent 60%), radial-gradient(50% 50% at 0% 100%, rgba(201,165,90,.06), transparent 70%)",
        }}
      />
      <div className="container relative grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
        <div className="animate-fade-up">
          <p className="eyebrow">Advogado criminalista · {site.region}</p>

          <h1 className="mt-5 text-[2.5rem] text-text sm:text-5xl lg:text-[4rem]">
            Defesa criminal com <span className="italic text-gold">estratégia</span>, sigilo e resposta rápida
          </h1>

          <p className="mt-6 max-w-xl text-lg text-text-muted">
            {site.name} atua na defesa de quem enfrenta prisão em flagrante, investigação ou processo criminal em{" "}
            {site.mainCity}, Santos, São Vicente e toda a Baixada Santista. Também atende causas trabalhistas, de
            família e cíveis.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              source="hero"
              message="Olá, Dr. Thauan. Vim pelo site e preciso de atendimento em um caso criminal."
              className="sm:px-8"
            >
              Falar com o advogado agora
            </WhatsAppButton>
            <Link href="#areas" className="btn-outline">
              Ver áreas de atuação
            </Link>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {trust.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-text/85">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                  <Icon className="h-4 w-4 text-gold" strokeWidth={1.75} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:.15s] lg:max-w-none">
          <div className="absolute -inset-3 rounded-[28px] border border-gold/20" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] shadow-card">
            <Image
              src="/images/dr-thauan.jpg"
              alt={`${site.name}, ${site.title.toLowerCase()} em ${site.mainCity}`}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 384px, 90vw"
              className="object-cover object-[50%_35%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 rounded-card border border-gold/25 bg-ink/90 p-4 backdrop-blur sm:left-auto sm:right-[-1rem] sm:w-64">
            <p className="font-serif text-xl font-semibold text-text">{site.name}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-gold">{site.oab}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
