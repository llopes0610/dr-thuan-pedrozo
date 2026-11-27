import { whatsLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Botão flutuante do WhatsApp.
 * - Mobile: barra fixa no rodapé (alvo grande, sempre ao alcance do polegar).
 * - Desktop: botão redondo no canto inferior direito.
 */
export default function WhatsAppFloat() {
  const href = whatsLink();

  return (
    <>
      {/* Mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 backdrop-blur md:hidden">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="whatsapp"
          data-cta-source="sticky-mobile"
          className="btn-whats w-full"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Falar com o advogado agora
        </a>
      </div>

      {/* Desktop */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com o advogado pelo WhatsApp"
        data-cta="whatsapp"
        data-cta-source="float-desktop"
        className="group fixed bottom-6 right-6 z-40 hidden md:flex"
      >
        <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-text px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-card transition group-hover:opacity-100">
          Fale com o advogado
        </span>
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-whats text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,.7)] transition group-hover:scale-105">
          <span className="absolute inset-0 animate-whats-ring rounded-full bg-whats" aria-hidden />
          <WhatsAppIcon className="relative h-8 w-8" />
        </span>
      </a>
    </>
  );
}
