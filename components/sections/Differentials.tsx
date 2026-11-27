import { Clock, Eye, Layers, Lock, MessageCircle, Scale } from "lucide-react";

const items = [
  { icon: Clock, title: "Agilidade em urgências", text: "Prontidão para flagrantes, custódias e medidas que exigem resposta imediata." },
  { icon: Lock, title: "Sigilo absoluto", text: "Preservação da imagem, da privacidade e da dignidade do cliente e da família." },
  { icon: MessageCircle, title: "Comunicação clara", text: "Explicações sem juridiquês e retorno sobre cada movimentação do caso." },
  { icon: Layers, title: "Acompanhamento completo", text: "Da investigação aos recursos, com a mesma estratégia do início ao fim." },
  { icon: Eye, title: "Transparência", text: "Riscos, prazos e honorários apresentados com clareza desde o primeiro contato." },
  { icon: Scale, title: "Compromisso ético", text: "Atuação técnica, responsável e dentro dos limites da lei e do Código de Ética." },
];

export default function Differentials() {
  return (
    <section aria-labelledby="diferenciais-heading" className="section">
      <div className="container">
        <p className="eyebrow">Por que confiar</p>
        <h2 id="diferenciais-heading" className="h-section">
          Como o escritório trabalha
        </h2>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                <Icon className="h-5 w-5 text-gold" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-serif text-xl text-text">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
