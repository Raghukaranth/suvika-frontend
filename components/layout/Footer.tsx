"use client";

import {
  ArrowRight,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const footerSections = [
    {
      title: "Shop",
      links: [
        { href: "/#catalog", label: "All products" },
        { href: "/?collection=new-launch#catalog", label: "New arrivals" },
        { href: "/?collection=farewell-sale#catalog", label: "Sale" },
        { href: "/?collection=pure-silk#catalog", label: "Pure silk collections" },
      ],
    },
    {
      title: "Customer care",
      links: [
        { href: "/contact", label: "Contact us" },
        { href: "/contact#faq", label: "Help center" },
        { href: "/contact#shipping", label: "Shipping info" },
        { href: "/contact#returns", label: "Returns & exchanges" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/contact#our-story", label: "About us" },
        { href: "/contact", label: "Careers" },
        { href: "/contact", label: "Journal" },
        { href: "/contact", label: "Press" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy policy" },
        { href: "/terms", label: "Terms & conditions" },
        { href: "/cookies", label: "Cookie policy" },
        { href: "/privacy", label: "Accessibility" },
      ],
    },
  ];

  const socialLinks = [
    {
      href: "https://www.facebook.com/share/1APjKKQKiV/?mibextid=wwXIfr",
      icon: Facebook,
      label: "Facebook",
    },
    {
      href: "https://www.instagram.com/suvikastudio?igsh=MnVxazZtbG82YW10&utm_source=qr",
      icon: Instagram,
      label: "Instagram",
    },
    {
      href: "https://youtube.com/@suvikastudio?si=aUsWjv-5EuMNxcBJ",
      icon: Youtube,
      label: "YouTube",
    },
  ];

  return (
    <footer className="bg-[var(--color-border-10)] text-[var(--color-1)] border-t border-[var(--color-border-7)]">
      <div className="max-w-7xl mx-auto px-[var(--space-6)] md:px-[var(--space-8)]">
        {/* Newsletter */}
        <div className="py-[var(--space-10)] border-b border-[var(--color-border-7)]">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-[29px] leading-[36px] font-medium text-[var(--color-1)] mb-[var(--space-4)]">
              Stay in the loop
            </h3>
            <p className="text-[16px] leading-[24px] text-[var(--color-1)]/80 mb-[var(--space-6)]">
              Subscribe for pure silk releases, festive edits, and member previews.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex max-w-md mx-auto gap-[var(--space-2)]"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                className="flex-1 rounded-[var(--radius-sm)] border-[var(--color-border-7)] bg-[var(--color-surface)] text-[var(--color-1)]"
                required
              />
              <Button
                type="submit"
                className="rounded-[var(--radius-full)] bg-[var(--color-accent-teal)] text-[var(--color-1)] hover:bg-[var(--colors-button-hover-dark)] focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            {subscribed && (
              <p
                role="status"
                className="mt-[var(--space-3)] text-[13px] leading-[18.3333px] text-[var(--color-brand)] font-medium"
              >
                You are subscribed to Suvika Studio updates.
              </p>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="py-[var(--space-10)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[var(--space-8)]">
            <div className="lg:col-span-2">
              <Link
                href="/"
                aria-label="Suvika Studio Home"
                className="inline-flex items-center mb-[var(--space-5)] rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
              >
                <BrandLogo src="/images/suvika-logo.png" size="md" />
              </Link>
              <p className="text-[16px] leading-[24px] text-[var(--color-1)]/80 mb-[var(--space-6)] max-w-sm">
                Handpicked sarees and heritage weaves curated for modern wardrobes.
              </p>

              <div className="space-y-[var(--space-4)]">
                <div className="flex items-start gap-[var(--space-3)] text-[13px] leading-[18.3333px] text-[var(--color-1)]/85">
                  <MapPin className="h-4 w-4 text-[var(--color-brand)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-[var(--space-1)]">
                    <strong className="text-[var(--color-1)] font-medium">Suvika Studio</strong>
                    <span>No. 7/A, 1st floor,</span>
                    <span>BTM 6th stage, above Electrolux,</span>
                    <span>Near Krishna Kuteera Hotel, Hulimavu</span>
                    <span>Bengaluru, Karnataka 560076</span>
                  </div>
                </div>

                <div className="flex items-start gap-[var(--space-3)] text-[13px] leading-[18.3333px] text-[var(--color-1)]/85">
                  <Phone className="h-4 w-4 text-[var(--color-brand)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-[var(--space-1)]">
                    <span>
                      Call:{" "}
                      <a href="tel:7337799891" className="hover:text-[var(--color-brand)] transition-colors">
                        7337799891
                      </a>
                    </span>
                    <a href="tel:7892151829" className="hover:text-[var(--color-brand)] transition-colors">
                      7892151829
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-[var(--space-3)] pt-[var(--space-2)]">
                  {socialLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={item.label}
                        className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-border-7)] bg-[var(--color-surface)] text-[var(--color-1)] transition-colors duration-150 hover:bg-[var(--colors-button-hover-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-teal)]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {footerSections.map((section) => (
              <div key={section.title} className="lg:col-span-1">
                <h4 className="text-[13px] leading-[18.3333px] font-semibold text-[var(--color-1)] mb-[var(--space-5)]">
                  {section.title}
                </h4>
                <ul className="space-y-[var(--space-3)]">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13px] leading-[18.3333px] text-[var(--color-1)]/80 hover:text-[var(--color-brand)] transition-colors inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-[var(--space-4)] bg-[var(--color-border-7)]" />

        {/* Bottom Row */}
        <div className="py-[var(--space-6)] flex flex-col md:flex-row justify-between items-center gap-[var(--space-4)]">
          <p className="text-[13px] leading-[18.3333px] text-[var(--color-1)]/80">
            © {new Date().getFullYear()} Suvika Studio. All rights reserved.
          </p>

          <div className="flex items-center gap-[var(--space-6)] text-[13px] leading-[18.3333px]">
            <Link href="/privacy" className="text-[var(--color-1)]/80 hover:text-[var(--color-brand)] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-[var(--color-1)]/80 hover:text-[var(--color-brand)] transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="text-[var(--color-1)]/80 hover:text-[var(--color-brand)] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}