import Link from "next/link";
import { site } from "@/lib/site";
import WhatsAppButton from "@/components/whatsapp/WhatsAppButton";

type Props = { title?: string; text?: string; message?: string };

export default function FinalCta({
  title = "Precisa de um advogado agora?",
  text = "Explique sua situação pelo WhatsApp. O contato é direto com o advogado, com total sigilo.",
  message,
}: Props) {
  return (
    <section className="section pt-0">
      <div className="container">
        <div className="relative overflow-hidden rounded-[28px] border border-gold/30 bg-gradient-to-br from-surface via-grafite-light to-ink px-6 py-12 text-center md:px-16 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(50% 80% at 50% 0%, rgba(201,165,90,.18), transparent 70%)" }}
          />
          <div className="relative">
            <p className="eyebrow justify-center">{site.name} · {site.oab}</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl text-text md:text-5xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-text-muted md:text-lg">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppButton source="cta-final" message={message} className="sm:px-10">
                Falar no WhatsApp
              </WhatsAppButton>
              <Link href="/contato" className="btn-outline">
                Outras formas de contato
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
