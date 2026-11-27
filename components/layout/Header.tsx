"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site, whatsLink } from "@/lib/site";
import WhatsAppIcon from "@/components/whatsapp/WhatsAppIcon";

const nav = [
  { href: "/", label: "Início" },
  { href: "/areas/penal", label: "Direito Criminal" },
  { href: "/#areas", label: "Áreas de atuação" },
  { href: "/sobre", label: "Sobre" },
  { href: "/#faq", label: "Dúvidas" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — página inicial`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 font-serif text-lg font-semibold text-gold">
            TP
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-lg font-semibold text-text">{site.name}</span>
            <span className="hidden whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-text-muted sm:block">
              {site.title} · {site.oab}
            </span>
          </span>
        </Link>

        <nav aria-label="Menu principal" className="hidden items-center gap-1 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors hover:text-gold ${
                pathname === item.href ? "text-gold" : "text-text/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            data-cta-source="header"
            className="btn-whats hidden min-h-[42px] px-5 text-sm sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-text xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink xl:hidden"
      >
        <nav aria-label="Menu mobile" className="container flex flex-col py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-serif text-2xl text-text"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="whatsapp"
            data-cta-source="menu-mobile"
            className="btn-whats mt-8 w-full"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>
          <p className="mt-4 text-center text-sm text-text-muted">{site.email}</p>
        </nav>
      </div>
    </header>
  );
}
