"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "left" | "right";

interface RevealProps {
  children: React.ReactNode;
  /** Direção de entrada do elemento. */
  direction?: Direction;
  /** Atraso em ms — use para escalonar (stagger) elementos irmãos. */
  delay?: number;
  /** Classes extras aplicadas ao wrapper. */
  className?: string;
  /** Se false, reanima toda vez que entra/sai da viewport. Padrão: true. */
  once?: boolean;
}

/**
 * Primitiva de animação de revelação ao rolar (scroll reveal).
 *
 * - Usa IntersectionObserver (performático, sem libs).
 * - Anima apenas `opacity` e `transform` (sem reflow/layout thrash).
 * - Respeita `prefers-reduced-motion`: revela imediatamente, sem transição.
 *
 * O estilo visual mora em globals.css (.reveal / [data-direction] / .is-visible).
 */
export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Acessibilidade: sem movimento para quem prefere menos animação.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      data-direction={direction}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
