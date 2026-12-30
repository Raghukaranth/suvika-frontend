"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/home/ProductCard";
import QuickViewModal, {
  type QuickViewProduct,
} from "@/components/home/QuickViewModal";

export interface CatalogProduct extends QuickViewProduct {
  rating?: number;
  reviewCount?: number;
  category?: string;
}

interface NewArrivalsProps {
  endpointPath?: string;
  limit?: number;
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

function NewArrivalsContent({
  endpointPath = "/api/v1/products",
  limit = 5,
}: NewArrivalsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] =
    useState<CatalogProduct | null>(null);

  const collection = searchParams.get("collection") || "";
  const maxPriceParam = searchParams.get("maxPrice") || "";
  const query = (searchParams.get("q") || "").trim();

  useEffect(() => {
    let active = true;

    async function fetchNewArrivals() {
      try {
        setLoading(true);
        setError(null);

        const url = new URL(`${API_BASE_URL}${endpointPath}`);
        if (collection) url.searchParams.set("collection", collection);
        if (maxPriceParam) url.searchParams.set("maxPrice", maxPriceParam);
        if (query) url.searchParams.set("q", query);

        const res = await fetch(url.toString(), { cache: "no-store" });
        if (!res.ok) {
          throw new Error(`Failed to load new arrivals (${res.status})`);
        }

        const data = await res.json();
        const rawList: CatalogProduct[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.products)
            ? data.products
            : [];

        const maxPrice = maxPriceParam ? Number(maxPriceParam) : null;
        const needle = query.toLowerCase();

        const filtered = rawList.filter((item) => {
          const price = Number(item.price) || 0;
          if (maxPrice !== null && !Number.isNaN(maxPrice) && price > maxPrice) {
            return false;
          }
          if (needle) {
            const haystack =
              `${item.sku || ""} ${item.name || ""} ${item.slug || ""}`.toLowerCase();
            if (!haystack.includes(needle)) return false;
          }
          return true;
        });

        if (active) {
          setProducts(filtered.slice(0, limit));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Could not load products"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchNewArrivals();
    return () => {
      active = false;
    };
  }, [endpointPath, limit, collection, maxPriceParam, query]);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="w-full bg-[var(--color-surface)] py-10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="sm:pl-[12%]">
            <h2
              id="new-arrivals-heading"
              className="inline-block border-b-[3px] border-[var(--color-1)] pb-1 text-[29px] font-medium leading-[36px] tracking-wide text-[var(--color-1)]"
            >
              New arrivals
            </h2>
          </div>

          <Link
            href="/?collection=new-launch#catalog"
            className="inline-flex self-start border-b border-[var(--color-1)] pb-1 text-[13px] font-medium leading-[18.3333px] text-[var(--color-1)] transition-colors duration-150 hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)] sm:self-auto"
          >
            View all products »
          </Link>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <ul
            aria-label="Loading new arrivals"
            className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-5"
          >
            {Array.from({ length: limit }).map((_, idx) => (
              <li key={idx} className="animate-pulse">
                <div className="aspect-[3/4] w-full rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)]" />
                <div className="mx-auto mt-3 h-3.5 w-2/3 rounded-[var(--radius-sm)] bg-[var(--color-border-7)]" />
                <div className="mx-auto mt-2 h-3.5 w-1/2 rounded-[var(--radius-sm)] bg-[var(--color-border-7)]" />
              </li>
            ))}
          </ul>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="rounded-[var(--radius-md)] border border-[var(--color-highlight-danger)] bg-[var(--color-border-10)] p-6 text-center text-[13px] leading-[18.3333px] text-[var(--color-highlight-danger)]"
          >
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)] p-6 text-center text-[16px] leading-[24px] text-[var(--color-1)]/80">
            No new arrivals available right now.
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {products.map((item, idx) => (
              <li key={`${item.id}-${item.slug ?? idx}`}>
                <ProductCard
                  product={item}
                  onQuickView={(selected) => setQuickViewProduct(selected)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onBuyNow={(_item, qty) => {
          setQuickViewProduct(null);
          void qty;
          router.push("/cart");
        }}
      />
    </section>
  );
}

export default function NewArrivals(props: NewArrivalsProps) {
  return (
    <Suspense
      fallback={
        <section
          aria-label="Loading new arrivals"
          className="w-full bg-[var(--color-surface)] py-10"
        >
          <div className="mx-auto max-w-7xl px-6 md:px-8">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
              {Array.from({ length: props.limit ?? 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="aspect-[3/4] animate-pulse rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)]"
                />
              ))}
            </div>
          </div>
        </section>
      }
    >
      <NewArrivalsContent {...props} />
    </Suspense>
  );
}