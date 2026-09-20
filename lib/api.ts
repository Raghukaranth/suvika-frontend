import { Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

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
 * Handles the base URL, JSON headers, and error normalization.
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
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
 * Product endpoints — adjust the paths to match your backend.
 */
/**
 * Product endpoints — adjust the paths to match your backend.
 */
export const productApi = {
  getAll: async () => {
    // Await the response and tell TypeScript it's an object containing a products array
    const data = await api.get<{ products: Product[] }>("/api/v1/products");
    
    // Return ONLY the array so your frontend can map over it
    return data.products; 
  },
  
  getById: (id: number | string) => api.get<Product>(`/api/v1/products/${id}`),
};
