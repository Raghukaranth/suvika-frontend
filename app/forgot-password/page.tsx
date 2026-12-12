"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim() || !newPassword || !confirmPassword) {
      setError("Enter your email address, new password, and confirmation.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation password do not match.");
      return;
    }

    setLoading(true);
    try {
      const authBaseUrl =
        process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:8080";

      const res = await fetch(`${authBaseUrl}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          newPassword,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        if (data && typeof data === "object" && !("success" in data)) {
          const fieldMessages = Object.values(data).filter(
            (val): val is string => typeof val === "string"
          );
          throw new Error(fieldMessages[0] || "Could not reset password.");
        }
        throw new Error(
          data?.message || "Unable to reset password. Please try again."
        );
      }

      setSuccess(
        data?.message || "Password updated successfully. You can now sign in."
      );
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-secondary px-4 py-10 font-sans">
      <div className="w-full max-w-[420px] bg-card text-card-foreground border border-border rounded-xl p-8 shadow-sm">
        <div className="mb-5 flex items-center gap-2 bg-accent text-accent-foreground rounded-sm px-3 py-2 text-xs font-medium">
          <span aria-hidden="true">🔑</span>
          <span>Reset your account password securely</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground">
          Forgot password
        </h1>
        <p className="mt-1 text-sm text-secondary-foreground">
          Enter your registered email and choose a new password.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 border border-destructive bg-destructive/10 text-destructive rounded-sm px-3 py-2 text-xs"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mt-4 border border-border bg-accent text-accent-foreground rounded-sm px-3 py-2 text-xs font-medium"
          >
            {success}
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
            <label
              htmlFor="newPassword"
              className="block text-xs font-medium text-foreground mb-1"
            >
              New password
            </label>
            <input
              id="newPassword"
              type="password"
              autoComplete="new-password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium text-foreground mb-1"
            >
              Confirm new password
            </label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full bg-background text-foreground border border-input rounded-sm px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer bg-primary text-primary-foreground rounded-full px-6 py-3 text-sm font-semibold transition-opacity duration-150 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Updating password..." : "Reset password"}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 text-center">
          <Link
            href="/login"
            className="text-xs font-semibold text-foreground hover:opacity-80 underline"
          >
            Back to sign in
          </Link>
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