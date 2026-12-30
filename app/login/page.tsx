// app/login/page.tsx
"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  email: string;
  fullName: string;
  role: string;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawRedirect = searchParams.get("redirect");
  const redirectTo =
    rawRedirect && rawRedirect.startsWith("/") ? rawRedirect : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Enter both your email address and password to continue.");
      return;
    }

    setLoading(true);
    try {
      const authBaseUrl =
        process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8080";

      const res = await fetch(`${authBaseUrl}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        if (data && typeof data === "object" && !("success" in data)) {
          const fieldMessages = Object.values(data).filter(
            (val): val is string => typeof val === "string"
          );
          throw new Error(
            fieldMessages[0] || "Check your email and password and try again."
          );
        }
        throw new Error(
          data?.message || "Invalid email or password. Please try again."
        );
      }

      const authData = data as AuthResponse;
      if (!authData.token) {
        throw new Error("Authentication succeeded without a session token.");
      }

      localStorage.setItem(
        "bloom_user",
        JSON.stringify({
          token: authData.token,
          email: authData.email || email.trim(),
          fullName: authData.fullName || "",
          role: authData.role || "",
        })
      );
      window.dispatchEvent(new Event("bloom-auth-change"));

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Check your credentials and try again."
      );
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary px-4 py-10 font-sans">
      <div className="w-full max-w-[420px] bg-card text-card-foreground border border-border rounded-xl p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-2 bg-accent text-accent-foreground rounded-sm px-3 py-2 text-xs font-medium">
          <span aria-hidden="true">🔒</span>
          <span>Sign in to complete your checkout securely</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground">
          Sign in to Bloom E
        </h1>
        <p className="mt-1 text-sm text-secondary-foreground">
          Your cart items are saved and ready for payment.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 border border-destructive bg-destructive/10 text-destructive rounded-sm px-3 py-2 text-xs"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-foreground mb-1"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="password"
                className="block text-xs font-medium text-foreground"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-secondary-foreground hover:text-foreground underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

          <div className="pt-1 text-center">
            <Link
              href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
              className="text-xs font-semibold text-foreground hover:opacity-80 underline"
            >
              New to Bloom E? Create an account
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Signing in..."
              : redirectTo === "/payment"
                ? "Sign in and continue to payment"
                : "Sign in"}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href="/cart"
            className="text-xs font-medium text-secondary-foreground hover:text-foreground underline"
          >
            Return to cart
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-secondary text-sm text-muted-foreground">
          Loading sign-in...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}