"use client";

import { useRef } from "react";
import { Send } from "lucide-react";
import { site, whatsLink } from "@/lib/site";
import WhatsAppIcon from "@/components/whatsapp/WhatsAppIcon";

const situations = [
  "Prisão em flagrante",
  "Audiência de custódia",
  "Investigação / Inquérito",
  "Processo criminal em andamento",
  "Medida protetiva",
  "Trabalhista",
  "Família e Sucessões",
  "Cível / Consumidor",
  "Outro assunto",
];

/**
 * Formulário com dois caminhos:
 * 1. Principal: monta a mensagem e abre o WhatsApp (conversão imediata).
 * 2. Alternativo: envia por e-mail via FormSubmit.
 */
export default function ContactForm({ sent = false }: { sent?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);

  function sendWhats() {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const nome = String(data.get("nome") || "").trim();
    const cidade = String(data.get("cidade") || "").trim();
    const assunto = String(data.get("assunto") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();

    const text = [
      `Olá, Dr. Thauan. Meu nome é ${nome}${cidade ? `, de ${cidade}` : ""}.`,
      `Assunto: ${assunto}.`,
      mensagem ? `\n${mensagem}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const win = window.open(whatsLink(text), "_blank", "noopener,noreferrer");
    if (!win) window.location.href = whatsLink(text);
  }

  return (
    <form
      ref={formRef}
      action={`https://formsubmit.co/${site.email}`}
      method="POST"
      acceptCharset="UTF-8"
      className="card grid gap-4 bg-grafite-light p-6 md:p-8"
    >
      {sent && (
        <p role="status" className="rounded-medium border border-whats/40 bg-whats/10 px-4 py-3 text-sm text-text">
          Mensagem recebida. O retorno será feito o quanto antes.
        </p>
      )}

      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_subject" value="Novo contato pelo site — Dr. Thauan Pedrozo" />
      <input type="hidden" name="_next" value={`${site.url}/contato?ok=1`} />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-text/85">
          Nome
          <input name="nome" required autoComplete="name" placeholder="Seu nome" className="field" />
        </label>
        <label className="grid gap-1.5 text-sm text-text/85">
          Telefone / WhatsApp
          <input
            name="telefone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="(13) 90000-0000"
            className="field"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm text-text/85">
          Cidade
          <input name="cidade" autoComplete="address-level2" placeholder="Ex.: Praia Grande" className="field" />
        </label>
        <label className="grid gap-1.5 text-sm text-text/85">
          Assunto
          <select name="assunto" required defaultValue="" className="field">
            <option value="" disabled>
              Selecione
            </option>
            {situations.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-1.5 text-sm text-text/85">
        Conte brevemente o caso <span className="text-text-muted">(opcional)</span>
        <textarea name="mensagem" rows={4} placeholder="Não é necessário entrar em detalhes sensíveis." className="field" />
      </label>

      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={sendWhats} data-cta="whatsapp" data-cta-source="form" className="btn-whats">
          <WhatsAppIcon className="h-5 w-5" />
          Enviar pelo WhatsApp
        </button>
        <button type="submit" className="btn-outline">
          <Send className="h-4 w-4" />
          Enviar por e-mail
        </button>
      </div>

      <p className="text-xs text-text-muted">
        Suas informações são protegidas por sigilo profissional e usadas apenas para retorno do contato.
      </p>
    </form>
  );
}
