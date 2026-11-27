const steps = [
  {
    title: "Você entra em contato",
    text: "Pelo WhatsApp, por e-mail ou pelo formulário. Em urgências, o primeiro retorno é prioritário.",
  },
  {
    title: "Análise inicial sigilosa",
    text: "Entendimento dos fatos, dos documentos e do momento do caso, com orientação sobre os próximos passos.",
  },
  {
    title: "Estratégia e proposta",
    text: "Definição da linha de defesa e apresentação clara dos honorários, prazos e riscos envolvidos.",
  },
  {
    title: "Acompanhamento até o fim",
    text: "Atualizações frequentes sobre cada movimentação do processo. Você não fica sem resposta.",
  },
];

export default function Process() {
  return (
    <section aria-labelledby="processo-heading" className="section bg-grafite-light">
      <div className="container">
        <p className="eyebrow">Como funciona</p>
        <h2 id="processo-heading" className="h-section">
          Atendimento direto, do primeiro contato ao fim do processo
        </h2>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-card border border-line bg-grafite p-6">
              <span className="font-serif text-5xl font-semibold text-gold/40">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-xl text-text">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
