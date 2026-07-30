"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

type Status = "idle" | "enviando" | "ok" | "erro" | "sem-endpoint";
type Campo = "nome" | "email" | "telefone" | "mensagem" | "consentimento_privacidade";
type Erros = Partial<Record<Campo, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "min-h-11 w-full border-0 border-b border-border bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground";
const labelClass =
  "mb-2 block text-xs uppercase tracking-[0.18em] text-muted";

function texto(formData: FormData, nome: string) {
  const valor = formData.get(nome);
  return typeof valor === "string" ? valor.trim() : "";
}

function validar(formData: FormData): Erros {
  const erros: Erros = {};
  const nome = texto(formData, "nome");
  const email = texto(formData, "email");
  const telefone = texto(formData, "telefone");
  const mensagem = texto(formData, "mensagem");

  if (nome.length < 2) erros.nome = "Informe seu nome.";
  if (!EMAIL_RE.test(email)) erros.email = "Informe um e-mail válido.";

  if (telefone) {
    const digitos = telefone.replace(/\D/g, "");
    if (digitos.length < 10 || digitos.length > 13) {
      erros.telefone = "Informe um telefone com DDD válido.";
    }
  }

  if (mensagem.length < 10) {
    erros.mensagem = "Conte um pouco mais sobre o seu projeto (mínimo de 10 caracteres).";
  }

  if (formData.get("consentimento_privacidade") !== "sim") {
    erros.consentimento_privacidade =
      "É necessário autorizar o uso dos dados para receber o retorno.";
  }

  return erros;
}

function MensagemErro({ id, mensagem }: { id: string; mensagem?: string }) {
  if (!mensagem) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-foreground">
      {mensagem}
    </p>
  );
}

export default function ContatoForm({ endpoint }: { endpoint: string | null }) {
  const [status, setStatus] = useState<Status>("idle");
  const [erros, setErros] = useState<Erros>({});
  const enviandoRef = useRef(false);

  function handleInput(event: FormEvent<HTMLFormElement>) {
    const campo = (event.target as HTMLInputElement | HTMLTextAreaElement).name as Campo;
    if (!campo) return;

    setErros((atuais) => {
      if (!atuais[campo]) return atuais;
      const proximos = { ...atuais };
      delete proximos[campo];
      return proximos;
    });

    if (status !== "idle" && status !== "enviando") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviandoRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    // O Formspree ignora silenciosamente submissões que preencherem `_gotcha`.
    if (texto(formData, "_gotcha")) {
      form.reset();
      setStatus("ok");
      return;
    }

    const proximosErros = validar(formData);
    const primeiroCampo = Object.keys(proximosErros)[0] as Campo | undefined;
    if (primeiroCampo) {
      setErros(proximosErros);
      const elemento = form.elements.namedItem(primeiroCampo);
      if (elemento instanceof HTMLElement) elemento.focus();
      return;
    }

    if (!endpoint) {
      setStatus("sem-endpoint");
      return;
    }

    enviandoRef.current = true;
    setErros({});
    setStatus("enviando");

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const resposta = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!resposta.ok) throw new Error(`Falha no envio: ${resposta.status}`);

      form.reset();
      setStatus("ok");
    } catch {
      setStatus("erro");
    } finally {
      window.clearTimeout(timeout);
      enviandoRef.current = false;
    }
  }

  return (
    <form
      action={endpoint ?? undefined}
      method="POST"
      onInput={handleInput}
      onSubmit={handleSubmit}
      className="space-y-7"
      noValidate
    >
      <p className="eyebrow">Enviar mensagem</p>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contato-empresa">Empresa</label>
        <input
          id="contato-empresa"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="nome" className={labelClass}>
          Nome
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          aria-invalid={Boolean(erros.nome)}
          aria-describedby={erros.nome ? "nome-erro" : undefined}
          className={inputClass}
        />
        <MensagemErro id="nome-erro" mensagem={erros.nome} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={160}
          autoComplete="email"
          inputMode="email"
          aria-invalid={Boolean(erros.email)}
          aria-describedby={erros.email ? "email-erro" : undefined}
          className={inputClass}
        />
        <MensagemErro id="email-erro" mensagem={erros.email} />
      </div>

      <div>
        <label htmlFor="telefone" className={labelClass}>
          Telefone <span className="normal-case tracking-normal">(opcional)</span>
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          maxLength={20}
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={Boolean(erros.telefone)}
          aria-describedby={erros.telefone ? "telefone-erro" : undefined}
          className={inputClass}
        />
        <MensagemErro id="telefone-erro" mensagem={erros.telefone} />
      </div>

      <div>
        <label htmlFor="mensagem" className={labelClass}>
          Mensagem
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          aria-invalid={Boolean(erros.mensagem)}
          aria-describedby={erros.mensagem ? "mensagem-erro" : undefined}
          className={`${inputClass} min-h-32 resize-y`}
        />
        <MensagemErro id="mensagem-erro" mensagem={erros.mensagem} />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consentimento-privacidade"
            name="consentimento_privacidade"
            type="checkbox"
            value="sim"
            required
            aria-invalid={Boolean(erros.consentimento_privacidade)}
            aria-describedby={
              erros.consentimento_privacidade ? "consentimento-privacidade-erro" : undefined
            }
            className="mt-0.5 h-5 w-5 shrink-0 accent-foreground"
          />
          <label htmlFor="consentimento-privacidade" className="text-sm leading-relaxed text-muted">
            Autorizo o uso dos meus dados para o retorno deste contato e li a{" "}
            <Link href="/privacidade" className="underline underline-offset-2 hover:text-foreground">
              Política de Privacidade
            </Link>
            .
          </label>
        </div>
        <MensagemErro
          id="consentimento-privacidade-erro"
          mensagem={erros.consentimento_privacidade}
        />
      </div>

      <button
        type="submit"
        disabled={status === "enviando"}
        className="min-h-11 w-full border border-foreground px-8 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-200 hover:bg-foreground hover:text-background disabled:cursor-wait disabled:opacity-50 sm:w-auto"
      >
        {status === "enviando" ? "Enviando…" : "Enviar"}
      </button>

      <div aria-live="polite" aria-atomic="true" className="min-h-[1.25rem] text-sm">
        {status === "ok" && (
          <p className="text-foreground">Mensagem enviada. Retornaremos em breve — obrigada.</p>
        )}
        {status === "erro" && (
          <p role="alert" className="text-foreground">
            Não foi possível enviar agora. Tente novamente ou use os canais ao lado.
          </p>
        )}
        {status === "sem-endpoint" && (
          <p role="alert" className="text-muted">
            O envio aguarda a ativação do canal de atendimento. Enquanto isso, fale conosco pelo Instagram.
          </p>
        )}
      </div>
    </form>
  );
}
