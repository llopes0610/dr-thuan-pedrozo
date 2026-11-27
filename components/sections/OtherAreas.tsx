import Link from "next/link";
import { ArrowRight, Briefcase, Scale, ShieldCheck, Users } from "lucide-react";
import { areas } from "@/lib/areas";

const icons: Record<string, typeof Scale> = {
  penal: ShieldCheck,
  trabalhista: Briefcase,
  familia: Users,
  civel: Scale,
};

export default function OtherAreas({ exclude }: { exclude?: string }) {
  const list = areas.filter((a) => a.slug !== exclude);

  return (
    <section id="areas" aria-labelledby="areas-heading" className="section bg-grafite-light">
      <div className="container">
        <p className="eyebrow">Áreas de atuação</p>
        <h2 id="areas-heading" className="h-section">
          {exclude ? "Outras áreas de atuação" : "Foco criminal, atuação completa"}
        </h2>
        <p className="lead">
          A advocacia criminal é a especialidade do escritório. Para que você tenha um único advogado de confiança,
          também atendemos as demandas mais comuns de outras áreas.
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {list.map((a) => {
            const Icon = icons[a.slug] ?? Scale;
            return (
              <li key={a.slug}>
                <Link
                  href={`/areas/${a.slug}`}
                  className={`card card-hover group flex h-full flex-col ${
                    a.featured ? "border-gold/40 bg-gradient-to-b from-gold/10 to-transparent" : "bg-grafite"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                    {a.featured && (
                      <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                        Especialidade
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-text">{a.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{a.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                    Saiba mais <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
