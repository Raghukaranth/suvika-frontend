"use client";

import { api } from "@/lib/api";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  orderNumber: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    orderNumber: "",
    subject: "Order support",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      await api.post("/api/inquiry/contact", {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: [form.subject, form.orderNumber && `Order ${form.orderNumber}`, form.message.trim()]
          .filter(Boolean)
          .join(" | "),
      });
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        orderNumber: "",
        subject: "Order support",
        message: "",
      });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-background text-foreground font-sans">
      {/* Page Header Banner */}
      <section className="bg-surface border-b border-border py-[61px] px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-4 text-[13px] leading-[18.3333px] text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">Contact</li>
            </ol>
          </nav>

          <h1 className="text-[29px] md:text-[60px] leading-[36px] md:leading-[82.5px] font-bold text-brand tracking-tight">
            We are here to help
          </h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-[24px] text-foreground">
            Questions about your order, sizing, or returns? Send us a message and our support team will reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-6xl mx-auto py-[61px] px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Trust Signals & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface border border-border rounded-md p-6 md:p-8 shadow-sm">
              <h2 className="text-[20px] md:text-[26px] leading-[25.2px] md:leading-[35.3375px] font-bold text-brand mb-6">
                Reach us directly
              </h2>

              <ul className="space-y-5 text-[14px] leading-[20px]">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 p-2 rounded-full bg-background border border-border text-brand">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">Email support</p>
                    <a
                      href="mailto:support@suvikastudio.com"
                      className="text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
                    >
                      support@suvikastudio.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 p-2 rounded-full bg-background border border-border text-brand">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="text-foreground">+91 98765 43210</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 p-2 rounded-full bg-background border border-border text-brand">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">Working hours</p>
                    <p className="text-foreground">Monday to Saturday, 10:00 AM – 6:30 PM IST</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="mt-0.5 p-2 rounded-full bg-background border border-border text-brand">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">Studio address</p>
                    <p className="text-foreground">Suvika Studio, Bengaluru, Karnataka, India</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Trust Guarantee Card */}
            <div className="bg-background border border-border rounded-md p-6 shadow-sm flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-[14px] leading-[20px]">
                <p className="font-bold text-foreground">Fast & secure assistance</p>
                <p className="mt-1 text-foreground">
                  Every inquiry is handled by a real team member—never an automated dead end.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-background border border-border rounded-md p-6 md:p-8 shadow-sm">
              <h2 className="text-[20px] md:text-[26px] leading-[25.2px] md:leading-[35.3375px] font-bold text-brand mb-2">
                Send a message
              </h2>
              <p className="text-[14px] leading-[20px] text-foreground mb-6">
                Fields marked with * are required.
              </p>

              {/* Status Banners (ARIA live region) */}
              <div aria-live="polite" className="mb-6">
                {status === "success" && (
                  <div className="flex items-start gap-3 p-4 rounded-sm border border-brand bg-surface text-foreground text-[14px]">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Message sent</p>
                      <p>Thank you for reaching out. We will get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-3 p-4 rounded-sm border border-destructive bg-surface text-destructive text-[14px]">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Something went wrong</p>
                      <p>We could not send your message. Please try again or email us directly.</p>
                    </div>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your name"
                      className={`w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        errors.name ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1 text-[13px] text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                    >
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@example.com"
                      className={`w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                        errors.email ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1 text-[13px] text-destructive">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                    >
                      Phone number (optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91"
                      className="w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border border-border bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    />
                  </div>

                  {/* Order Number */}
                  <div>
                    <label
                      htmlFor="contact-order"
                      className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                    >
                      Order number (optional)
                    </label>
                    <input
                      id="contact-order"
                      name="orderNumber"
                      type="text"
                      value={form.orderNumber}
                      onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                      placeholder="#SS-1024"
                      className="w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border border-border bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border border-border bg-background text-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <option value="Order support">Order support</option>
                    <option value="Returns and exchanges">Returns and exchanges</option>
                    <option value="Product inquiry">Product inquiry</option>
                    <option value="Wholesale or collaboration">Wholesale or collaboration</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[14px] leading-[20px] font-medium text-foreground mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder="How can we help you today?"
                    className={`w-full px-3.5 py-2.5 text-[16px] leading-[24px] rounded-sm border bg-background text-foreground placeholder:text-muted-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand resize-y ${
                      errors.message ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1 text-[13px] text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Single Primary CTA */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full sm:w-auto px-8 py-3 rounded-full bg-brand text-primary-foreground text-[16px] leading-[24px] font-medium hover:bg-button-hover hover:text-foreground active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200"
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}