"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import BrandLogo from "@/components/layout/BrandLogo";

const ANNOUNCEMENTS = [
  "GRAND FAREWELL 2026 IS LIVE | UP TO 70% OFF SHOP NOW!",
  "GRAND FAREWELL 2026 IS LIVE | UP TO 70% OFF SHOP NOW!",
  "GRAND FAREWELL 2026 IS LIVE | UP TO 70% OFF SHOP NOW!",
];

const TOP_NAV = [
  { href: "/", label: "HOME" },
  { href: "/?collection=new-launch#catalog", label: "NEW LAUNCH" },
  { href: "/?collection=categories#catalog", label: "SHOP BY CATEGORIES", hasMenu: true },
  { href: "/?collection=pure-silk#catalog", label: "PURE SILK COLLECTIONS", hasMenu: true },
  { href: "/?collection=all#catalog", label: "ALL COLLECTIONS" },
];

const SUB_NAV = [
  { href: "/?collection=pre-booking#catalog", label: "PRE-BOOKING" },
  { href: "/contact#our-story", label: "OUR STORY" },
  { href: "/contact", label: "CONTACT US" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { cart } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}#catalog` : "/#catalog");
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-[var(--color-border-10)] border-b border-[var(--color-border-7)]">
      {/* Announcement Bar */}
      <div
        aria-label="Store announcements"
        className="w-full overflow-hidden bg-[var(--colors-button-hover-dark)] text-[var(--color-1)] border-b border-[var(--color-border-7)]"
      >
        <div className="flex w-max animate-trust-marquee py-[var(--space-2)]">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, index) => (
            <span
              key={`${text}-${index}`}
              className="px-[var(--space-11)] text-[13px] leading-[18.3333px] font-medium tracking-wide whitespace-nowrap"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-[var(--space-6)] md:px-[var(--space-8)] py-[var(--space-5)]">
        <div className="flex items-center justify-between gap-[var(--space-6)]">
          <Link
            href="/"
            aria-label="Suvika Handpicked Treasures home"
            className="inline-flex items-center rounded-[var(--radius-sm)] p-[var(--space-1)] transition-opacity duration-150 hover:opacity-85 active:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)] focus-visible:ring-offset-2"
          >
            <BrandLogo src="/images/suvika-logo.png" size="md" />
          </Link>

          {/* Desktop Two-Row Navigation */}
          <div className="hidden lg:flex flex-col items-center gap-[var(--space-3)]">
            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-[var(--space-7)] text-[13px] leading-[18.3333px] font-medium tracking-wide">
                {TOP_NAV.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-[var(--space-1)] py-[var(--space-1)] text-[var(--color-1)] hover:text-[var(--color-brand)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)] rounded-[var(--radius-sm)]"
                    >
                      <span>{item.label}</span>
                      {item.hasMenu && <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Secondary navigation">
              <ul className="flex items-center gap-[var(--space-7)] text-[13px] leading-[18.3333px] font-medium tracking-wide">
                {SUB_NAV.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="py-[var(--space-1)] text-[var(--color-1)] hover:text-[var(--color-brand)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)] rounded-[var(--radius-sm)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Utility Actions */}
          <div className="flex items-center gap-[var(--space-2)]">
            <button
              type="button"
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-full)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <Link
              href="/orders"
              aria-label="My orders"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-full)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
            >
              <User className="w-5 h-5" aria-hidden="true" />
            </Link>

            <Link
              href="/cart"
              aria-label={`Shopping bag with ${itemCount} items`}
              className="relative inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-full)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              <span className="absolute top-[var(--space-2)] right-[var(--space-2)] inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-accent-teal)] px-[var(--space-1)] text-[13px] font-bold text-[var(--color-1)]">
                {itemCount}
              </span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-[44px] w-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-7)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearch} className="mt-[var(--space-5)] flex gap-[var(--space-3)]">
            <label htmlFor="header-search" className="sr-only">
              Search sarees and collections
            </label>
            <input
              id="header-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pure silk sarees, Kanchipuram, Banarasi..."
              className="flex-1 rounded-[var(--radius-sm)] border border-[var(--color-border-7)] bg-[var(--color-surface)] px-[var(--space-5)] py-[var(--space-4)] text-[16px] text-[var(--color-1)] placeholder:text-[var(--color-highlight-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
            />
            <button
              type="submit"
              className="rounded-[var(--radius-full)] bg-[var(--color-accent-teal)] px-[var(--space-7)] py-[var(--space-4)] text-[16px] font-medium text-[var(--color-1)] hover:bg-[var(--colors-button-hover-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
            >
              Search
            </button>
          </form>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav aria-label="Mobile navigation" className="lg:hidden mt-[var(--space-5)] border-t border-[var(--color-border-7)] pt-[var(--space-5)]">
            <ul className="flex flex-col gap-[var(--space-2)] text-[16px] font-medium">
              {[...TOP_NAV, ...SUB_NAV].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-[var(--radius-sm)] px-[var(--space-5)] py-[var(--space-4)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}