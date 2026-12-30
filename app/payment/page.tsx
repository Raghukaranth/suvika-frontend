"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Address, ApiError, orderApi, PaymentResult } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const emptyAddress: Address = {
  name: "", phone: "", line1: "", line2: "", city: "", state: "", pincode: "",
};

const fields: {
  key: keyof Address;
  label: string;
  autoComplete: string;
  pattern?: string;
  optional?: boolean;
}[] = [
  { key: "name", label: "Full name", autoComplete: "name" },
  { key: "phone", label: "Mobile number (10 digits)", autoComplete: "tel-national", pattern: "[6-9][0-9]{9}" },
  { key: "line1", label: "Address", autoComplete: "address-line1" },
  { key: "line2", label: "Landmark (optional)", autoComplete: "address-line2", optional: true },
  { key: "city", label: "City", autoComplete: "address-level2" },
  { key: "state", label: "State", autoComplete: "address-level1" },
  { key: "pincode", label: "PIN code", autoComplete: "postal-code", pattern: "[1-9][0-9]{5}" },
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const router = useRouter();
  const { cart, clearCart, loaded } = useCart();
  // Stops the empty-cart redirect from firing after a successful payment
  const paid = useRef(false);
  const [loading, setLoading] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [address, setAddress] = useState<Address>(emptyAddress);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    if (!loaded || paid.current) return;
    if (cart.length === 0) {
      router.replace("/cart");
    } else if (!localStorage.getItem("bloom_user")) {
      router.replace("/login?redirect=/payment");
    } else {
      setAuthorized(true);
    }
  }, [loaded, cart.length, router]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    try {
      setLoading(true);

      const order = await orderApi.create(
        cart.map((item) => ({ productId: item.id, quantity: item.quantity })),
        address,
      );

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Suvika Studio",
        description: "Secure checkout",
        order_id: order.razorpayOrderId,
        prefill: { name: address.name, contact: address.phone },
        handler: async (result: PaymentResult) => {
          try {
            await orderApi.confirm(order.id, result);
            paid.current = true;
            clearCart();
            alert(`Payment successful. Payment ID: ${result.razorpay_payment_id}`);
            router.push("/orders");
          } catch {
            alert(`We could not confirm your payment. Please contact us with ID ${result.razorpay_payment_id}.`);
          }
        },
        theme: { color: "#802095" },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        localStorage.removeItem("bloom_user");
        router.push("/login?redirect=/payment");
        return;
      }
      console.error("Payment initialization failed:", error);
      alert("Failed to initiate payment. Please check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  if (!authorized) return null;

  return (
    <main className="max-w-xl mx-auto px-4 py-10">
      <Card>
        <CardHeader>
          <CardTitle>Complete payment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleCheckout} className="space-y-3">
            <h2 className="font-semibold">Delivery address</h2>
            {fields.map((f) => (
              <label key={f.key} className="block text-sm">
                {f.label}
                <input
                  value={address[f.key]}
                  onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                  required={!f.optional}
                  pattern={f.pattern}
                  autoComplete={f.autoComplete}
                  className="mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-7)] bg-white px-3 py-2"
                />
              </label>
            ))}

            <div className="flex justify-between font-semibold text-lg pt-2">
              <span>Total payable</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              disabled={loading || cart.length === 0}
              className="w-full cursor-pointer rounded-full bg-[#802095] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Preparing payment..." : "Pay with Razorpay"}
            </button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}