/** Ícones SVG mínimos usados no site (traço fino, alinhado à estética da marca). */

type IconProps = { className?: string };

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}

export function WhatsappIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.13h-.01c-1.52 0-3.01-.41-4.3-1.18l-.31-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 01-1.26-4.35c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.82c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43-.14-.01-.31-.01-.48-.01-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

/* ---- Ícones dos pilares (traço fino) ------------------------------------- */

export function FuncionalidadeIcon({ className }: IconProps) {
  // planta / grelha — funcionalidade e organização do espaço
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1} className={className} aria-hidden="true">
      <rect x="7" y="7" width="34" height="34" />
      <path d="M7 20h34M20 20v21M20 20V7" />
    </svg>
  );
}

export function EsteticaIcon({ className }: IconProps) {
  // losango — proporção e composição
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1} className={className} aria-hidden="true">
      <path d="M24 6 42 24 24 42 6 24z" />
      <path d="M15 24h18M24 15v18" opacity="0.5" />
    </svg>
  );
}

export function BemEstarIcon({ className }: IconProps) {
  // folha — acolhimento e bem-estar
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1} className={className} aria-hidden="true">
      <path d="M40 8C18 8 8 20 8 40 30 40 40 28 40 8z" />
      <path d="M8 40C16 30 26 20 34 15" />
    </svg>
  );
}
