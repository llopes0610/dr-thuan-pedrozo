import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd, breadcrumbSchema } from "@/components/seo/JsonLd";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
};

export default function PageHeader({ eyebrow, title, intro, crumbs, children }: Props) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16 md:-mt-20 md:pt-20">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 70% at 90% 0%, rgba(201,165,90,.13), transparent 65%)" }}
      />
      <div className="container relative py-12 md:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-text-muted">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="hover:text-gold">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-text/80">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mt-8">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-[2.25rem] text-text sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-text-muted">{intro}</p>
        {children}
      </div>
    </section>
  );
}
