"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ApiError, Order, orderApi } from "@/lib/api";

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("bloom_user")) {
      router.replace("/login?redirect=/orders");
      return;
    }
    orderApi
      .list()
      .then(setOrders)
      .catch((e) => {
        if (e instanceof ApiError && e.status === 401) {
          localStorage.removeItem("bloom_user");
          router.replace("/login?redirect=/orders");
        } else {
          setError("We couldn’t load your orders. Please try again.");
        }
      });
  }, [router]);

  const signOut = async () => {
    const user = JSON.parse(localStorage.getItem("bloom_user") ?? "null");
    const authUrl = process.env.NEXT_PUBLIC_AUTH_API_URL ?? "http://localhost:8081";
    try {
      await fetch(`${authUrl}/api/v1/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${user?.token ?? ""}` },
      });
    } catch {
      // still sign out in this browser if the server can't be reached
    }
    localStorage.removeItem("bloom_user");
    window.dispatchEvent(new Event("bloom-auth-change"));
    router.push("/");
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My orders</h1>
        <button type="button" onClick={signOut} className="cursor-pointer text-sm underline">
          Sign out
        </button>
      </div>

      {error && <p role="alert">{error}</p>}
      {!error && !orders && <p>Loading your orders...</p>}
      {orders?.length === 0 && (
        <p>
          You have no orders yet. <Link href="/" className="underline">Continue shopping</Link>
        </p>
      )}

      <ul className="space-y-4">
        {orders?.map((order) => (
          <li key={order.id} className="rounded-[var(--radius-md)] border border-[var(--color-border-7)] bg-white p-4">
            <div className="flex justify-between font-semibold">
              <span>Order #{order.id}</span>
              <span>{order.status === "PAID" ? "Paid" : "Payment not completed"}</span>
            </div>
            <p className="text-sm">{new Date(order.createdAt).toLocaleDateString("en-IN")}</p>
            <ul className="my-2 text-sm">
              {order.items.map((item) => (
                <li key={item.productId}>
                  {item.name} × {item.quantity}
                </li>
              ))}
            </ul>
            <p className="font-semibold">₹{order.total.toFixed(2)}</p>
            <p className="text-sm">
              Deliver to {order.address.name}, {order.address.city} {order.address.pincode}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
