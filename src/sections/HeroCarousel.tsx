"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import ResponsiveImage from "@/components/ResponsiveImage";
import { heroImages } from "@/data/hero.imagens.generated";

interface SlideConfig {
  image: (typeof heroImages)[number];
  objectPosition?: string;
}

const slides: SlideConfig[] = [
  { image: heroImages[0], objectPosition: "center bottom" }, // Fachada 01: inicia do total final dela (base/chão)
  { image: heroImages[1], objectPosition: "center center" },
  { image: heroImages[2], objectPosition: "center center" },
  { image: heroImages[3], objectPosition: "center center" },
  { image: heroImages[4], objectPosition: "center center" },
  { image: heroImages[5], objectPosition: "center center" },
  { image: heroImages[6], objectPosition: "center center" },
  { image: heroImages[7], objectPosition: "center center" },
  { image: heroImages[8], objectPosition: "center center" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const previousSlideRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused || !isInView || !isPageVisible || prefersReducedMotion) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, isInView, isPageVisible, prefersReducedMotion, next]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Evita trocar e preparar slides enquanto o hero nao esta visivel.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(section);

    const onVisibilityChange = () =>
      setIsPageVisible(document.visibilityState === "visible");
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Mantem apenas o anterior, o atual e o proximo para preservar o crossfade
  // sem acumular as sete fotos decodificadas na memoria.
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  useEffect(() => {
    const nextIndex = (current + 1) % slides.length;
    setLoaded(new Set([previousSlideRef.current, current, nextIndex]));
    previousSlideRef.current = current;
  }, [current]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (deltaX < 0) next();
    else prev();
  };

  return (
    <section
      ref={sectionRef}
      className="hero-viewport relative w-full touch-pan-y overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carrossel"
      aria-label="Projetos em destaque"
      aria-live="off"
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out md:duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== current}
        >
          {(loaded.has(index) || index === current) && (
            <ResponsiveImage
              imagem={slide.image}
              alt=""
              fill
              className="object-cover"
              style={slide.objectPosition ? { objectPosition: slide.objectPosition } : undefined}
              priority={index === 0}
              sizes="100vw"
            />
          )}
          {/* Overlay para leitura */}
          <div className="absolute inset-0 bg-cafe/30" />
        </div>
      ))}

      {/* Seta anterior */}
      <button
        onClick={prev}
        aria-label="Slide anterior"
        className="touch-target absolute left-1 top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center text-white/70 transition-colors duration-200 hover:text-white sm:left-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
          className="h-8 w-8 md:h-10 md:w-10"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Seta próximo */}
      <button
        onClick={next}
        aria-label="Próximo slide"
        className="touch-target absolute right-1 top-1/2 z-20 flex -translate-y-1/2 cursor-pointer items-center justify-center text-white/70 transition-colors duration-200 hover:text-white sm:right-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
          className="h-8 w-8 md:h-10 md:w-10"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-20 flex -translate-x-1/2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Ir para slide ${index + 1}`}
            aria-current={index === current}
            className="touch-target flex cursor-pointer items-center justify-center"
          >
            <span
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current ? "w-7 bg-white" : "w-2 bg-white/40"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
