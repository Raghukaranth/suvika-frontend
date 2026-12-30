import { Suspense } from "react";
import HeroCarousel from "@/components/home/HeroCarousel";
import CollectionGrid from "@/components/home/CollectionGrid";
import PriceBands from "@/components/home/PriceBands";
import NewArrivals from "@/components/home/NewArrivals";
import ProductList from "@/components/home/ProductList";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[var(--color-1)]">
      <HeroCarousel />
      <CollectionGrid endpointPath="/collections" limit={5}/>
      <PriceBands />
      <Suspense fallback={null}>
        <NewArrivals endpointPath="/api/v1/products" limit={5} />
      </Suspense>
      <section
        id="catalog"
        aria-label="Product catalog"
        className="px-[var(--space-6)] md:px-[var(--space-8)] py-[var(--space-10)]"
      >
        <div className="max-w-7xl mx-auto">
          <ProductList />
        </div>
      </section>
    </div>
  );
}