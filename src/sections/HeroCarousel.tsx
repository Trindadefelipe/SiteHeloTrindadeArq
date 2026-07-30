"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

const slides = [
  { image: "/images/hero/hero-1.jpg" },
  { image: "/images/hero/hero-2.jpg" },
  { image: "/images/hero/hero-3.jpg" },
  { image: "/images/hero/hero-4.jpg" },
  { image: "/images/hero/hero-5.jpg" },
  { image: "/images/hero/hero-6.jpg" },
  { image: "/images/hero/hero-7.jpg" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const previousSlideRef = useRef(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused || !isInView || !isPageVisible) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, isInView, isPageVisible, next]);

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

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carrossel"
      aria-label="Projetos em destaque"
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== current}
        >
          {(loaded.has(index) || index === current) && (
            <Image
              src={slide.image}
              alt={`Projeto Helo Trindade ${index + 1}`}
              fill
              className="object-cover"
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
        className="absolute left-6 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-white/50 transition-colors duration-300 hover:text-white"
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
        className="absolute right-6 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-white/50 transition-colors duration-300 hover:text-white"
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
      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Ir para slide ${index + 1}`}
            aria-current={index === current}
            className={`h-2 cursor-pointer rounded-full transition-all duration-500 ${
              index === current ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
