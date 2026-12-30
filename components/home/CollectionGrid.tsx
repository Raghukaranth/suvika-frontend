"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export interface CollectionItem {
  id?: number | string;
  slug?: string;
  title?: string;
  name?: string;
  image?: string;
  imageUrl?: string;
  href?: string;
}

interface CollectionGridProps {
  endpointPath?: string;
  title?: string;
  limit?: number;
}

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
).replace(/\/$/, "");

export default function CollectionGrid({
  endpointPath = "/api/v1/collections",
  title = "Shop by collection",
  limit = 5,
}: CollectionGridProps) {
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchCollections() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`${API_BASE_URL}${endpointPath}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error(`Failed to load collections (${res.status})`);
        }

        const data = await res.json();
        const rawList: CollectionItem[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.collections)
            ? data.collections
            : [];

        // Deduplicate by slug, id, or title so React keys never collide
        const seen = new Set<string>();
        const uniqueList = rawList.filter((col, idx) => {
          const dedupeKey = String(
            col.slug || col.id || col.title || col.name || idx
          ).toLowerCase();
          if (seen.has(dedupeKey)) return false;
          seen.add(dedupeKey);
          return true;
        });

        if (active) {
          setCollections(uniqueList);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Could not load collections"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchCollections();
    return () => {
      active = false;
    };
  }, [endpointPath]);

  return (
    <section
      aria-labelledby="collection-grid-heading"
      className="w-full bg-[var(--color-surface)] py-10"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2
            id="collection-grid-heading"
            className="inline-block border-b-[3px] border-[var(--color-1)] pb-1 text-[29px] font-medium leading-[36px] tracking-wide text-[var(--color-1)]"
          >
            {title}
          </h2>
        </div>

        {loading && (
          <ul
            aria-label="Loading collections"
            className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-5"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <li key={`skeleton-${idx}`} className="animate-pulse">
                <div className="aspect-[3/4] w-full rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)]" />
                <div className="mx-auto mt-3 h-3.5 w-2/3 rounded-[var(--radius-sm)] bg-[var(--color-border-7)]" />
              </li>
            ))}
          </ul>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-[var(--radius-md)] border border-[var(--color-highlight-danger)] bg-[var(--color-border-10)] p-6 text-center text-[13px] text-[var(--color-highlight-danger)]"
          >
            {error}
          </div>
        )}

        {!loading && !error && collections.length === 0 && (
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)] p-6 text-center text-[14px] text-[var(--color-1)]/80">
            No collections available right now.
          </div>
        )}

        {!loading && !error && collections.length > 0 && (
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
            {collections.map((col, idx) => {
              const label = col.title || col.name || "Collection";
              const slug = col.slug || String(col.id ?? idx);
              const href =
                col.href || `/?collection=${encodeURIComponent(slug)}#catalog`;
              const rawImage =
                col.image || col.imageUrl || "/images/NoImage.jpg";
              const imageUrl = rawImage.startsWith("http")
                ? rawImage
                : `${API_BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

              return (
                <li key={`${col.id ?? "col"}-${slug}-${idx}`}>
                  <Link
                    href={href}
                    className="group block overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)] transition-colors duration-150 hover:border-[var(--color-accent-teal)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--color-border-10)]">
                      <img
                        src={imageUrl}
                        alt={label}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="truncate px-3 py-3 text-center text-[13px] font-medium text-[var(--color-1)]">
                      {label}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}