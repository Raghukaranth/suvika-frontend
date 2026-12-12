"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function hasAuthToken(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = localStorage.getItem("bloom_user");
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.token);
  } catch {
    return false;
  }
}

export default function OrderSummary() {
  const router = useRouter();
  const { cart } = useCart();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleProceedToPayment = () => {
    if (cart.length === 0) return;

    if (!hasAuthToken()) {
      router.push("/login?redirect=/payment");
      return;
    }

    router.push("/payment");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>

        <Button
          type="button"
          onClick={handleProceedToPayment}
          disabled={cart.length === 0}
          className="w-full cursor-pointer bg-primary text-primary-foreground rounded-full hover:opacity-90 disabled:opacity-50"
        >
          Proceed to payment
        </Button>
      </CardContent>
    </Card>
  );
}