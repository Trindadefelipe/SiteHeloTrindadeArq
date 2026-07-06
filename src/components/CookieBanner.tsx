"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "ht-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      /* localStorage indisponível — não mostra */
    }
  }, []);

  const aceitar = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4"
    >
      <div className="max-w-3xl mx-auto bg-cafe text-algodao/90 shadow-lg rounded-sm px-5 py-4 flex flex-col sm:flex-row items-center gap-4">
        <p className="text-xs sm:text-sm leading-relaxed text-center sm:text-left">
          Usamos cookies para melhorar sua experiência de navegação. Ao continuar,
          você concorda com nossa{" "}
          <Link href="/privacidade" className="underline underline-offset-2 hover:text-algodao">
            Política de Privacidade
          </Link>
          .
        </p>
        <button
          onClick={aceitar}
          className="flex-none text-xs tracking-[0.2em] uppercase bg-algodao text-cafe px-5 py-2.5 hover:bg-algodao/90 transition-colors"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
