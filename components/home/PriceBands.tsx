import Link from "next/link";

const PRICE_BANDS = [
  {
    id: "under-1500",
    label: "Under 1500",
    maxPrice: 1500,
    subtitle: "Daily drapes",
    href: "/?maxPrice=1500#catalog",
  },
  {
    id: "under-3000",
    label: "Under 3000",
    maxPrice: 3000,
    subtitle: "Handloom edits",
    href: "/?maxPrice=3000#catalog",
  },
  {
    id: "under-5000",
    label: "Under 5000",
    maxPrice: 5000,
    subtitle: "Festive silks",
    href: "/?maxPrice=5000#catalog",
  },
  {
    id: "under-10000",
    label: "Under 10000",
    maxPrice: 10000,
    subtitle: "Heirloom weaves",
    href: "/?maxPrice=10000#catalog",
  },
];

export default function PriceBands() {
  return (
    <section
      aria-labelledby="price-bands-heading"
      className="w-full bg-[var(--color-surface)] pb-[var(--space-10)]"
    >
      <div className="max-w-7xl mx-auto px-[var(--space-6)] md:px-[var(--space-8)]">
        <h2 id="price-bands-heading" className="sr-only">
          Shop by price
        </h2>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-[var(--space-5)] md:gap-[var(--space-6)]">
          {PRICE_BANDS.map((band) => (
            <li key={band.id}>
              <Link
                href={band.href}
                className="group relative flex min-h-[140px] md:min-h-[170px] flex-col items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-[var(--color-border-10)] px-[var(--space-6)] py-[var(--space-7)] text-center transition-colors duration-150 hover:border-[var(--color-accent-teal)] hover:bg-[var(--colors-button-hover-light)] active:bg-[var(--color-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] focus-visible:ring-offset-2"
              >
                <span className="text-[13px] leading-[18.3333px] font-medium tracking-[0.18em] text-[var(--color-brand)]">
                  Under
                </span>
                <span className="mt-[var(--space-1)] text-[29px] md:text-[60px] leading-[36px] md:leading-[60px] font-bold tracking-tight text-[var(--color-1)]">
                  {band.maxPrice}
                </span>
                <span className="mt-[var(--space-3)] text-[13px] leading-[18.3333px] text-[var(--color-highlight-light)] group-hover:text-[var(--color-1)] transition-colors duration-150">
                  {band.subtitle}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}