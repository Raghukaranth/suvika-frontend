"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { paymentApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Declare Razorpay for TypeScript
declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function OrderSummary() {
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  // Calculate total price from cart items
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      setLoading(true);

      // 1. Call backend payment service (Port 8082) to get the orderId
      const response = await paymentApi.createPaymentIntent({
        amount: totalPrice,
        currency: "INR",
      });

      const { orderId } = response;
      console.log("Order ID received from backend:", orderId);

      // 2. Setup Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID", 
        amount: totalPrice * 100, // Razorpay expects amount in paise (multiply by 100)
        currency: "INR",
        name: "Bloom Shop",
        description: "Secure Checkout Payment",
        order_id: orderId, // Bind backend order ID
        handler: function (res: any) {
          // 3. Executed after successful payment via Card/UPI
          alert(`Payment Successful! Payment ID: ${res.razorpay_payment_id}`);
          console.log("Razorpay Response:", res);
          
          // Clear shopping cart
          clearCart();
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#f59e0b", // Matches theme accent color
        },
      };

      // 4. Open Razorpay checkout modal
      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();

    } catch (error) {
      console.error("Payment initialization failed:", error);
      alert("Failed to initiate payment. Please check your backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between font-semibold text-lg">
          <span>Total:</span>
          <span>₹{totalPrice.toFixed(2)}</span>
        </div>

        <Button
          onClick={handleCheckout}
          disabled={loading || cart.length === 0}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white"
        >
          {loading ? "Preparing Payment..." : "Proceed to Payment"}
        </Button>
      </CardContent>
    </Card>
  );
}