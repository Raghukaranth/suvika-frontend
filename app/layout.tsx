import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import StorefrontOverlays from "@/components/layout/StorefrontOverlays";
import { CartProvider } from "@/context/CartContext";
import type { Metadata } from "next";
import { Jost, Figtree } from "next/font/google";
import Script from "next/script";
// @ts-ignore -- Next.js handles CSS imports through its generated declarations.
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suvika Studio",
  description:
    "Discover curated pure sarees and silk collections on Suvika Studio. Enjoy fast delivery, secure checkout, and easy returns. Shop now!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased flex flex-col min-h-screen bg-[var(--color-surface)] text-[var(--color-1)]">
        <CartProvider>
          <Header />
          <main id="MainContent" className="flex-grow">
            {children}
          </main>
          <Footer />
          <StorefrontOverlays />
        </CartProvider>

        {/* Razorpay Checkout Script */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}