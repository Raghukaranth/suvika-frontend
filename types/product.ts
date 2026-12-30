export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

/** Shape returned by product-service. */
export interface ProductResponse {
  id: number;
  name: string;
  price: number;
  color: string | null;
  material: string | null;
  imageUrls: string[] | null;
}
