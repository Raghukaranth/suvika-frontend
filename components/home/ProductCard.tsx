"use client";

import { imageSrc } from "@/lib/images";
import { useState } from "react";
import Link from "next/link";
import { Check, Search, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";


interface Product {
  id: number | string;
  slug?: string;
  sku?: string;
  image?: string;
  imageUrl?: string;
  imageUrls?: string[];
  name: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  category?: string;
}

interface ProductCardProps {
  product: Product;
  onQuickView?: (item: Product) => void;
}

function formatSavings(amount: number) {
  return `Save Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatPrice(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const { addToCart } = useCart();

  const imageUrl = imageSrc(product.image || product.imageUrl || product.imageUrls?.[0]);

  const slug = product.slug || String(product.id);
  const title = product.sku || product.name;
  const price = Number(product.price) || 0;
  const originalPrice = Number(product.originalPrice) || 0;
  const savings = originalPrice > price ? originalPrice - price : 0;
  const rating = Number(product.rating) || 0;
  const reviewCount = Number(product.reviewCount) || 0;

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdding) return;
    setIsAdding(true);

    await new Promise((resolve) => setTimeout(resolve, 250));

    const numericId =
      typeof product.id === "number" ? product.id : Number(product.id);

    addToCart({
      id: Number.isFinite(numericId) ? numericId : 0,
      name: product.name,
      price,
      image: imageError ? "/images/NoImage.jpg" : imageUrl,
      quantity: 1,
    });

    setIsAdding(false);
    setJustAdded(true);

    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleQuickView = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)]">
        <Link
          href={`/product/${encodeURIComponent(slug)}`}
          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
        >
          {!imageError ? (
            <img
              src={imageUrl}
              alt={title}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[var(--color-surface)] px-4 text-center text-[13px] text-[var(--color-1)]/75">
              Image not available
            </div>
          )}
        </Link>

        {savings > 0 && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-[var(--radius-full)] bg-[#35a800] px-3 py-1 text-[12px] font-medium text-white">
            {formatSavings(savings)}
          </span>
        )}

        <button
          type="button"
          aria-label={`Quick view ${title}`}
          onClick={handleQuickView}
          className={cn(
            "absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-opacity duration-150",
            "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          )}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          className={cn(
            "pointer-events-none absolute inset-x-4 bottom-4 z-10 transition-opacity duration-150",
            "opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 focus-within:pointer-events-auto focus-within:opacity-100"
          )}
        >
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isAdding}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] py-3 text-[14px] font-medium text-white transition-colors duration-150",
              justAdded ? "bg-[#35a800]" : "bg-black hover:bg-black/90",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-70"
            )}
          >
            {isAdding ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                <span>Adding...</span>
              </>
            ) : justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to cart</span>
              </>
            ) : (
              <span>Add to cart</span>
            )}
          </button>
        </div>
      </div>

      <div className="mt-3 text-center">
        <Link
          href={`/product/${encodeURIComponent(slug)}`}
          className="block truncate text-[12px] font-medium uppercase tracking-wide text-[var(--color-1)] hover:text-[var(--color-brand)]"
        >
          {title}
        </Link>

        <div
          className="mt-1.5 inline-flex items-center justify-center gap-0.5"
          aria-label={`Rated ${rating} out of 5 from ${reviewCount} reviews`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={cn(
                "h-3.5 w-3.5",
                idx < Math.round(rating)
                  ? "fill-[var(--color-1)] text-[var(--color-1)]"
                  : "text-neutral-400"
              )}
              aria-hidden="true"
            />
          ))}
          <span className="ml-1 text-[12px] text-neutral-600">
            ({reviewCount})
          </span>
        </div>

        <p className="mt-1 text-[14px] font-medium text-[var(--color-1)]">
          {formatPrice(price)}
        </p>
      </div>
    </article>
  );
}