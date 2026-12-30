"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
).replace(/\/$/, "");

export interface QuickViewProduct {
  id: number | string;
  slug?: string;
  sku?: string;
  name: string;
  price: number;
  originalPrice?: number;
  description?: string;
  highlights?: string[];
  image?: string;
  imageUrl?: string;
}

interface QuickViewModalProps {
  product: QuickViewProduct | null;
  onClose: () => void;
  onBuyNow?: (product: QuickViewProduct, quantity: number) => void;
}

function formatInr(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function QuickViewModal({
  product,
  onClose,
  onBuyNow,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setQuantity(1);
    setImageError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const rawImage = product.image || product.imageUrl || "/images/NoImage.jpg";
  const imageUrl = rawImage.startsWith("http")
    ? rawImage
    : `${API_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const price = Number(product.price) || 0;
  const originalPrice = Number(product.originalPrice) || 0;
  const hasDiscount = originalPrice > price;

  const descriptionLines =
    product.highlights && product.highlights.length > 0
      ? product.highlights
      : (product.description || "")
          .split(/\n+/)
          .map((line) => line.trim())
          .filter(Boolean);

  const handleBuyNow = () => {
    const numericId =
      typeof product.id === "number" ? product.id : Number(product.id);

    addToCart({
      id: Number.isFinite(numericId) ? numericId : 0,
      name: product.name,
      price,
      image: imageError ? "/images/NoImage.jpg" : imageUrl,
      quantity,
    });

    if (onBuyNow) {
      onBuyNow(product, quantity);
    } else {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[var(--radius-md)] bg-[var(--color-surface)] p-6 text-[var(--color-1)] shadow-xl md:grid-cols-12 md:gap-8 md:p-8"
      >
        <button
          type="button"
          aria-label="Close quick view"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200/90 text-neutral-700 transition-colors hover:bg-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Left: Product details */}
        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <p className="text-[13px] italic text-neutral-600">
              Suvika Studio
            </p>

            <h2
              id="quick-view-title"
              className="mt-1 text-2xl font-semibold tracking-tight text-black sm:text-[28px]"
            >
              {product.name}
            </h2>

            {product.sku && (
              <p className="mt-2 text-[13px] text-neutral-700">
                Sku: {product.sku}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              {hasDiscount && (
                <span className="text-[15px] text-neutral-500 line-through">
                  {formatInr(originalPrice)}
                </span>
              )}
              <span
                className={cn(
                  "text-lg font-medium",
                  hasDiscount ? "text-[#b91c1c]" : "text-black"
                )}
              >
                {formatInr(price)}
              </span>
            </div>

            {descriptionLines.length > 0 && (
              <div className="mt-6 space-y-2.5 text-[14px] leading-relaxed text-neutral-800">
                {descriptionLines.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="quick-view-qty"
                className="block text-[13px] font-medium text-black"
              >
                Quantity
              </label>
              <div className="mt-2 inline-flex h-11 items-center rounded-[var(--radius-sm)] border border-neutral-300 bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-full w-11 items-center justify-center text-neutral-700 hover:bg-neutral-100"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <input
                  id="quick-view-qty"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="h-full w-12 border-x border-neutral-200 text-center text-[14px] font-medium text-black focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-full w-11 items-center justify-center text-neutral-700 hover:bg-neutral-100"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full rounded-[var(--radius-sm)] bg-black py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              Buy it now
            </button>
          </div>
        </div>

        {/* Right: Portrait image */}
        <div className="mt-6 md:col-span-6 md:mt-0">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-border-10)]">
            {!imageError ? (
              <img
                src={imageUrl}
                alt={product.name}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[13px] text-neutral-600">
                Image not available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}