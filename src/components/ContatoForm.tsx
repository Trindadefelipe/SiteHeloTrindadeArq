"use client";

import { useState } from "react";

type Status = "idle" | "enviando" | "ok" | "erro" | "sem-endpoint";

const inputClass =
  "min-h-11 w-full border-0 border-b border-border bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground";
const labelClass =
  "block text-xs uppercase tracking-[0.18em] text-muted mb-2";

export default function ContatoForm({ endpoint }: { endpoint: string | null }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Sem back-end no plano estático: envio só funciona com o endpoint (Formspree).
    // `endpoint` chega null enquanto estiver [PREENCHER] (fica fora do HTML).
    if (!endpoint) {
      setStatus("sem-endpoint");
      return;
    }

    setStatus("enviando");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("erro");
      }
    } catch {
      setStatus("erro");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7" noValidate={false}>
      <p className="eyebrow">Enviar mensagem</p>

      <div>
        <label htmlFor="nome" className={labelClass}>
          Nome
        </label>
        <input id="nome" name="nome" type="text" required autoComplete="name" className={inputClass} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>

      <div>
        <label htmlFor="telefone" className={labelClass}>
          Telefone
        </label>
        <input id="telefone" name="telefone" type="tel" autoComplete="tel" className={inputClass} />
      </div>

      <div>
        <label htmlFor="mensagem" className={labelClass}>
          Mensagem
        </label>
        <textarea id="mensagem" name="mensagem" required rows={5} className={`${inputClass} min-h-32 resize-y`} />
      </div>

      <button
        type="submit"
        disabled={status === "enviando"}
        className="min-h-11 w-full border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-foreground hover:text-background disabled:opacity-50 sm:w-auto"
      >
        {status === "enviando" ? "Enviando…" : "Enviar"}
      </button>

      {/* Feedback */}
      <div aria-live="polite" className="min-h-[1.25rem] text-sm">
        {status === "ok" && (
          <p className="text-foreground">Mensagem enviada. Retornaremos em breve — obrigada.</p>
        )}
        {status === "erro" && (
          <p className="text-foreground">Não foi possível enviar agora. Tente novamente ou use os canais ao lado.</p>
        )}
        {status === "sem-endpoint" && (
          <p className="text-muted">
            O envio automático ainda será conectado. Enquanto isso, fale conosco pelos canais ao lado.
          </p>
        )}
      </div>
    </form>
  );
}
