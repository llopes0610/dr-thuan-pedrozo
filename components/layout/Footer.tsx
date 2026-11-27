import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";
import { formattedPhone, site, whatsLink } from "@/lib/site";
import { areas } from "@/lib/areas";
import WhatsAppIcon from "@/components/whatsapp/WhatsAppIcon";

export default function Footer() {
  const year = new Date().getFullYear();
  const phone = formattedPhone();

  return (
    <footer className="border-t border-line bg-ink pb-28 md:pb-0">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-serif text-2xl font-semibold text-text">{site.name}</p>
          <p className="mt-1 text-sm text-gold">
            {site.title} · {site.oab}
          </p>
          <p className="mt-4 text-sm text-text-muted">
            Advocacia criminal com atuação em {site.region}. Atendimento presencial e online.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Áreas de atuação</p>
          <ul className="mt-4 space-y-2 text-sm">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="text-text/80 hover:text-gold">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Cidades atendidas</p>
          <p className="mt-4 text-sm leading-7 text-text/80">{site.cities.join(" · ")}</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">Contato</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={whatsLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="whatsapp"
                data-cta-source="footer"
                className="flex items-center gap-2 text-text/80 hover:text-gold"
              >
                <WhatsAppIcon className="h-4 w-4 text-whats" />
                {phone || "WhatsApp"}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all text-text/80 hover:text-gold">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-text/80 hover:text-gold"
              >
                <Instagram className="h-4 w-4 text-gold" />
                {site.instagramHandle}
              </a>
            </li>
            <li className="flex items-center gap-2 text-text/80">
              <MapPin className="h-4 w-4 text-gold" />
              {site.mainCity}/{site.state} e região
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container flex flex-col gap-2 py-6 text-xs text-text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {site.oab}. Todos os direitos reservados.
          </p>
          <p>Conteúdo de caráter informativo, conforme o Código de Ética da OAB e o Provimento 205/2021.</p>
        </div>
      </div>
    </footer>
  );
}
