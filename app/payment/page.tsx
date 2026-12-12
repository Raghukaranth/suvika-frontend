"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { paymentApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const user = localStorage.getItem("bloom_user");
    if (!user) {
      router.replace("/login?redirect=/payment");
    } else {
      setAuthorized(true);
    }
  }, [router]);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      setLoading(true);

      const response = await paymentApi.createPaymentIntent({
        amount: totalPrice,
        currency: "INR",
      });

      const { orderId } = response;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID",
        amount: Math.round(totalPrice * 100),
        currency: "INR",
        name: "Bloom E",
        description: "Secure Checkout Payment",
        order_id: orderId,
        handler: function (res: any) {
          alert(`Payment Successful! Payment ID: ${res.razorpay_payment_id}`);
          clearCart();
          router.push("/cart");
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#F59E0B",
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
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
          <div className="flex justify-between font-semibold text-lg">
            <span>Total payable</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>

          <Button
            type="button"
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
            className="w-full cursor-pointer bg-primary text-primary-foreground rounded-full hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Preparing payment..." : "Pay with Razorpay"}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}