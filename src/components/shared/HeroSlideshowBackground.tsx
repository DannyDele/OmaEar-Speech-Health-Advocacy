"use client";

import { useEffect, useState } from "react";

import { COLORS } from "@/constants/colors";
import { cn } from "@/lib/utils";

export type SlideshowSlide = {
  id: number | string;
  src: string;
  alt: string;
};

export const HERO_SLIDESHOW_DURATION_MS = 5000;

type HeroSlideshowBackgroundProps = {
  slides: SlideshowSlide[];
  /** When set, the parent controls which frame is visible (e.g. homepage tagline sync). */
  activeIndex?: number;
  /** Bottom gradient target colour — matches the section below the wave. */
  bottomFadeTo?: string;
};

/**
 * Stacked crossfade background used on the homepage hero and foundation page hero.
 */
export default function HeroSlideshowBackground({
  slides,
  activeIndex: controlledIndex,
  bottomFadeTo = "var(--color-surface-2)",
}: HeroSlideshowBackgroundProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const slideCount = slides.length;
  const current =
    controlledIndex !== undefined
      ? controlledIndex % Math.max(slideCount, 1)
      : internalIndex;

  useEffect(() => {
    if (controlledIndex !== undefined || slideCount <= 1) return;
    const id = window.setInterval(() => {
      setInternalIndex((c) => (c + 1) % slideCount);
    }, HERO_SLIDESHOW_DURATION_MS);
    return () => window.clearInterval(id);
  }, [controlledIndex, slideCount]);

  return (
    <div className="absolute inset-0 z-0" aria-hidden>
      {slides.map((slide, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={slide.id}
          src={slide.src}
          alt={slide.alt}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1100ms] ease-in-out",
            index === current ? "opacity-100" : "opacity-0",
          )}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}

      <div className="absolute inset-0" style={{ background: COLORS.heroOverlay }} />

      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, transparent, ${bottomFadeTo})`,
        }}
      />
    </div>
  );
}