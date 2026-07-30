"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import ResponsiveImage from "@/components/ResponsiveImage";
import type { ImagemProjetoOtimizada } from "@/data/projetos.imagens.generated";

/**
 * Galeria de projeto em masonry (colunas CSS) com lightbox.
 * - Clique amplia; ‹ › e ← → navegam; Esc / clique no fundo / ✕ fecham.
 * - Trava o scroll do corpo e devolve o foco ao thumbnail ao fechar.
 * Usa <img> nativo para respeitar o aspecto real de cada foto (sem distorção)
 * — o site é estático com imagens já dimensionadas.
 */
export default function GaleriaProjeto({
  imagens,
  nome,
}: {
  imagens: readonly ImagemProjetoOtimizada[];
  nome: string;
}) {
  const [aberto, setAberto] = useState<number | null>(null);
  const total = imagens.length;
  const gatilhos = useRef<(HTMLButtonElement | null)[]>([]);
  const origemRef = useRef<number | null>(null);
  const fecharRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const fechar = useCallback(() => {
    const origem = origemRef.current;
    setAberto(null);
    origemRef.current = null;
    if (origem !== null) {
      window.requestAnimationFrame(() => gatilhos.current[origem]?.focus());
    }
  }, []);
  const proxima = useCallback(
    () => setAberto((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );
  const anterior = useCallback(
    () => setAberto((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );

  // teclado + trava de scroll enquanto aberto
  useEffect(() => {
    if (aberto === null) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    fecharRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      else if (e.key === "ArrowRight") proxima();
      else if (e.key === "ArrowLeft") anterior();
      else if (e.key === "Tab") {
        // mantém o foco dentro do lightbox (focus trap)
        const foco = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!foco || foco.length === 0) return;
        const primeiro = foco[0];
        const ultimo = foco[foco.length - 1];
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primeiro.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowAnterior;
    };
  }, [aberto, fechar, proxima, anterior]);

  // Depois que o lightbox abre, antecipa somente as fotos vizinhas em alta.
  useEffect(() => {
    if (aberto === null || total < 2) return;
    const vizinhas = [(aberto - 1 + total) % total, (aberto + 1) % total];
    vizinhas.forEach((indice) => {
      const preload = new window.Image();
      preload.src = imagens[indice].lightbox.src;
    });
  }, [aberto, imagens, total]);

  const abrir = (i: number) => {
    origemRef.current = i;
    setAberto(i);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || total < 2) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (deltaX < 0) proxima();
    else anterior();
  };

  return (
    <>
      {/* Masonry */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {imagens.map((imagem, i) => (
          <button
            type="button"
            key={imagem.assetId}
            ref={(el) => {
              gatilhos.current[i] = el;
            }}
            onClick={() => abrir(i)}
            aria-label={`Ampliar foto ${i + 1} de ${nome}`}
            className="group mb-4 block w-full cursor-zoom-in overflow-hidden break-inside-avoid"
          >
            <ResponsiveImage
              imagem={imagem}
              alt={`${nome} — foto ${i + 1}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {aberto !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${aberto + 1} de ${total} — ${nome}`}
          onClick={fechar}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="lightbox-viewport lightbox-shell fixed inset-0 z-[70] flex touch-pan-y items-center justify-center bg-cafe/95 md:p-12"
        >
          <button
            type="button"
            ref={fecharRef}
            onClick={(event) => {
              event.stopPropagation();
              fechar();
            }}
            aria-label="Fechar"
            className="lightbox-close touch-target absolute z-10 flex items-center justify-center text-white/80 transition-colors hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                anterior();
              }}
              aria-label="Foto anterior"
              className="touch-target absolute left-1 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-white/75 transition-colors hover:text-white md:left-6"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagens[aberto].lightbox.src}
            width={imagens[aberto].lightbox.largura}
            height={imagens[aberto].lightbox.altura}
            alt={`${nome} — foto ${aberto + 1}`}
            decoding="async"
            draggable={false}
            onClick={(e) => e.stopPropagation()}
            className="lightbox-image h-auto w-auto max-w-full select-none object-contain"
          />

          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                proxima();
              }}
              aria-label="Próxima foto"
              className="touch-target absolute right-1 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-white/75 transition-colors hover:text-white md:right-6"
            >
              <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          )}

          <span className="lightbox-counter absolute left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] text-white/70">
            {aberto + 1} / {total}
          </span>
        </div>
      )}
    </>
  );
}
