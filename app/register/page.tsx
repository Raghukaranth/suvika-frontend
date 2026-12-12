"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get("redirect");
  const redirectTo =
    rawRedirect && rawRedirect.startsWith("/") ? rawRedirect : "/payment";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError("Enter your full name, email address, and password.");
      return;
    }

    setLoading(true);
    try {
      const authBaseUrl =
        process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8080";

      const res = await fetch(`${authBaseUrl}/api/v1/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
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
          throw new Error(fieldMessages[0] || "Registration failed.");
        }
        throw new Error(data?.message || "Could not create account.");
      }

      if (data?.token) {
        localStorage.setItem(
          "bloom_user",
          JSON.stringify({
            token: data.token,
            email: data.email || email.trim(),
            fullName: data.fullName || fullName.trim(),
            role: data.role || "",
          })
        );
        window.dispatchEvent(new Event("bloom-auth-change"));
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to register right now."
      );
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary px-4 py-10 font-sans">
      <div className="w-full max-w-[420px] bg-card text-card-foreground border border-border rounded-xl p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-2 bg-accent text-accent-foreground rounded-sm px-3 py-2 text-xs font-medium">
          <span aria-hidden="true">🔒</span>
          <span>Create an account to save your order and checkout</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground">
          Create your Bloom E account
        </h1>
        <p className="mt-1 text-sm text-secondary-foreground">
          Register to continue with your cart and payment.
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
              htmlFor="fullName"
              className="block text-xs font-medium text-foreground mb-1"
            >
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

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
            <label
              htmlFor="password"
              className="block text-xs font-medium text-foreground mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create account and continue"}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link
            href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
            className="text-xs font-medium text-secondary-foreground hover:text-foreground underline"
          >
            Already have an account? Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-secondary text-sm text-muted-foreground">
          Loading registration...
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}