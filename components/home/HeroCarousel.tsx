"use client";

import { useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    id: "pure-sarees",
    eyebrow: "Handloom Heritage",
    title: "Discover the beauty of pure sarees",
    subtitle: "Woven by master artisans with verified silk authenticity and insured dispatch.",
    ctaLabel: "Explore now",
    href: "/?collection=pure-silk#catalog",
    imageSrc: "/images/NoImage.jpg",
    imageAlt: "Pure silk saree draped on studio mannequin",
  },
  {
    id: "farewell-edit",
    eyebrow: "Grand Farewell 2026",
    title: "Our best discount price ever",
    subtitle: "Select heirloom weaves up to 70% off while archive stock lasts.",
    ctaLabel: "Explore now",
    href: "/?collection=farewell-sale#catalog",
    imageSrc: "/images/NoImage.jpg",
    imageAlt: "Zari-bordered silk saree close-up",
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured saree campaigns"
      className="relative w-full bg-[var(--color-9)] border-b border-[var(--color-7)] overflow-hidden"
    >
      <div className="relative min-h-[420px] md:min-h-[540px] w-full flex items-center">
        <img
          src={current.imageSrc}
          alt={current.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--color-highlight-dark)]/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-[var(--space-9)] md:px-[var(--space-12)] py-[var(--space-14)]">
          <div className="max-w-xl space-y-[var(--space-7)] text-[var(--color-10)]">
            <p className="text-[13px] leading-[18.3333px] font-medium tracking-wide">
              {current.eyebrow}
            </p>
            <h1 className="text-[29px] md:text-[49px] leading-[36px] md:leading-[61.2px] font-bold tracking-tight">
              {current.title}
            </h1>
            <p className="text-[16px] leading-[24px] text-[var(--color-10)]/90">
              {current.subtitle}
            </p>
            <Link
              href={current.href}
              className="inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-3)] px-[var(--space-11)] py-[var(--space-7)] text-[14px] leading-[21px] font-medium text-[var(--color-highlight-dark)] transition-colors duration-150 hover:bg-[var(--colors-button-hover-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-10)] focus-visible:ring-offset-2"
            >
              {current.ctaLabel}
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Dots */}
      <div
        role="tablist"
        aria-label="Choose hero slide"
        className="absolute bottom-[var(--space-9)] left-1/2 -translate-x-1/2 z-10 flex items-center gap-[var(--space-4)]"
      >
        {SLIDES.map((slide, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Show slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-[10px] rounded-[var(--radius-full)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-3)] ${
                selected
                  ? "w-[24px] bg-[var(--color-10)]"
                  : "w-[10px] bg-[var(--color-10)]/50 hover:bg-[var(--color-10)]/80"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}