import { imageSrc } from "@/lib/images";
import { Product, ProductResponse } from "@/types/product";

function toProduct(p: ProductResponse): Product {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    image: imageSrc(p.imageUrls?.[0]),
    description: [p.material, p.color].filter((v) => v && v !== "-").join(", "),
  };
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const ORDER_API_URL = process.env.NEXT_PUBLIC_ORDER_API_URL ?? "http://localhost:8083";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Generic request handler — every API call goes through here.
 * Handles the base URL selection, JSON headers, and error normalization.
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  // Pick the service from an internal header, then remove it before sending
  const finalHeaders: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  const selectedBaseUrl =
    finalHeaders["X-Target-Service"] === "order" ? ORDER_API_URL : API_URL;
  delete finalHeaders["X-Target-Service"];

  // 4. Fetch using the correct base URL
  const res = await fetch(`${selectedBaseUrl}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...finalHeaders,
    },
  });

  if (!res.ok) {
    throw new ApiError(
      res.status,
      `API request failed: ${res.status} ${res.statusText}`,
    );
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json();
}

/**
 * Generic HTTP verbs — call these for any endpoint.
 *
 * @example
 * const user = await api.get<User>("/api/users/1");
 * await api.post("/api/orders", { items: cart });
 */
export const api = {
  get: <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),

  put: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),

  patch: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),

  delete: <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};

/**
 * Product endpoints — communicating with Port 8080
 */
export const productApi = {
  getAll: async () => {
    const data = await api.get<{ products: ProductResponse[] }>("/api/v1/products");
    return data.products.map(toProduct);
  },

  getById: async (id: number | string) =>
    toProduct(await api.get<ProductResponse>(`/api/v1/products/${id}`)),
};

export interface Address {
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Checkout {
  id: number;
  razorpayOrderId: string;
  amount: number; // paise
  currency: string;
}

export interface Order {
  id: number;
  status: "CREATED" | "PAID";
  total: number;
  createdAt: string;
  items: { productId: number; name: string; unitPrice: number; quantity: number }[];
  address: Address;
}

export interface PaymentResult {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

function orderOptions(): RequestInit {
  const user = JSON.parse(localStorage.getItem("bloom_user") ?? "null");
  return {
    headers: {
      "X-Target-Service": "order",
      Authorization: `Bearer ${user?.token ?? ""}`,
    },
  };
}

export const orderApi = {
  create: (items: { productId: number; quantity: number }[], address: Address) =>
    api.post<Checkout>("/api/v1/orders", { items, address }, orderOptions()),

  confirm: (id: number, r: PaymentResult) =>
    api.post<Order>(
      `/api/v1/orders/${id}/confirm`,
      { paymentId: r.razorpay_payment_id, signature: r.razorpay_signature },
      orderOptions(),
    ),

  list: () => api.get<Order[]>("/api/v1/orders", orderOptions()),
};
