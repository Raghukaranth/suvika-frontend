"use client";

import { useState } from "react";

export type BrandLogoProps = {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-[36px]",
  md: "h-[44px]",
  lg: "h-[60px]",
};

export default function BrandLogo({
  src = "/images/suvika-logo.png",
  alt = "Suvika Handpicked Treasures",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`inline-flex items-center gap-[var(--space-3)] rounded-[var(--radius-sm)] border border-[var(--color-6)] bg-[var(--color-8)] px-[var(--space-6)] py-[var(--space-2)] text-[var(--color-highlight)] ${className}`}
      >
        <span className="h-[14px] w-[14px] rounded-[var(--radius-full)] bg-[var(--color-3)] shrink-0" />
        <span className="text-[16px] leading-[21px] font-medium tracking-tight">
          Suvika
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        className={`${SIZE_CLASSES[size]} w-auto max-w-[200px] object-contain rounded-[var(--radius-sm)] transition-opacity duration-150`}
      />
    </span>
  );
}