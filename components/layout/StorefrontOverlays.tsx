"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export default function StorefrontOverlays() {
  const [showPromo, setShowPromo] = useState(true);

  return (
    <>
      {showPromo && (
        <div
          role="region"
          aria-label="Current promotion"
          className="fixed bottom-[var(--space-6)] left-[var(--space-6)] z-40 inline-flex items-center gap-[var(--space-4)] rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-surface)] px-[var(--space-6)] py-[var(--space-4)] text-[13px] leading-[18.3333px] font-medium text-[var(--color-1)]"
        >
          <span>Grand Farewell 2026</span>
          <button
            type="button"
            aria-label="Dismiss promotion"
            onClick={() => setShowPromo(false)}
            className="inline-flex h-[24px] w-[24px] items-center justify-center rounded-[var(--radius-full)] text-[var(--color-1)] transition-colors duration-150 hover:bg-[var(--color-border-7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Suvika Studio on WhatsApp"
        className="fixed bottom-[var(--space-6)] right-[var(--space-6)] z-40 inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-accent-teal)] text-[var(--color-1)] border border-[var(--color-border-10)] transition-all duration-150 hover:bg-[var(--colors-button-hover-dark)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-1)] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">1 unread support option</span>
      </a>
    </>
  );
}