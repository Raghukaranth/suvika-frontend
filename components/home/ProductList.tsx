import { productApi } from "@/lib/api";
import ProductCard from "./ProductCard";

export default async function ProductList() {
  const products = await productApi.getAll().catch(() => []);

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
      {products.length > 0 ? (
        products.map((product: any) => {
          // Transform the backend product shape to match the ProductCard props
          const formattedProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            // Grab the first image from the backend's imageUrls array, or use an empty string
            image: product.imageUrls?.[0] || "",
            category: product.collection
          };

          return <ProductCard key={formattedProduct.id} product={formattedProduct} />;
        })
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your filters or search terms
          </p>
        </div>
      )}
    </div>
  );
}