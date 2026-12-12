import { Product } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const PAYMENT_API_URL = process.env.NEXT_PUBLIC_PAYMENT_API_URL ?? "http://localhost:8082";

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
  // 1. Check if this request is targeted for the payment microservice
  const isPaymentRequest = 
    options.headers && 
    (options.headers as any)["X-Target-Service"] === "payment";

  // 2. Choose the appropriate base URL dynamically
  const selectedBaseUrl = isPaymentRequest ? PAYMENT_API_URL : API_URL;

  // 3. Clean up the internal header so it isn't sent over the network
  const finalHeaders = { ...options.headers };
  if (isPaymentRequest) {
    delete (finalHeaders as any)["X-Target-Service"];
  }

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
    const data = await api.get<{ products: Product[] }>("/api/v1/products");
    return data.products; 
  },
  
  getById: (id: number | string) => api.get<Product>(`/api/v1/products/${id}`),
};

export interface RazorpayOrderPayload {
  amount: number;
  currency: string;
}

export interface PaymentIntentResponse {
  orderId: string;
}

export const paymentApi = {
  createPaymentIntent: async (payload: RazorpayOrderPayload): Promise<PaymentIntentResponse> => {
    return api.post<PaymentIntentResponse>(
      "/api/payment/create-order",
      payload,
      {
        headers: {
          "X-Target-Service": "payment",
        },
      }
    );
  },
};