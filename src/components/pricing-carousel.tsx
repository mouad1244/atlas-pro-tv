"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function PricingCarousel({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  function finishSwipe(endX: number) {
    const startX = touchStart.current;
    touchStart.current = null;
    if (startX === null || Math.abs(endX - startX) < 45) return;

    setActive((index) => {
      if (endX < startX) return Math.min(index + 1, slides.length - 1);
      return Math.max(index - 1, 0);
    });
  }

  return (
    <div
      className="mt-10 lg:hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
        setPaused(true);
      }}
      onTouchEnd={(event) => {
        finishSwipe(event.changedTouches[0]?.clientX ?? 0);
        setPaused(false);
      }}
    >
      <div className="overflow-hidden px-1 pt-4 pb-3">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="w-full shrink-0 px-1.5"
              aria-hidden={index !== active}
              inert={index !== active}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2" aria-label="Choisir une formule">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Afficher la formule ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === active ? "w-8 bg-primary-light" : "w-2.5 bg-white/25 hover:bg-white/45"
            }`}
          />
        ))}
      </div>
      <p className="mt-3 text-center text-[12px] text-white/40">
        Les offres défilent automatiquement · glissez pour comparer
      </p>
    </div>
  );
}
