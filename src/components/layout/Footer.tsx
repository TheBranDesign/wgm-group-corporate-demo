"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, CheckCircle2, Mail, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { capabilitiesData } from "@/data/capabilities";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0B1425] text-white overflow-hidden border-t border-white/10">
      {/* Subtle ambient blue lighting */}
      <div
        className="pointer-events-none absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full bg-[#3979C9]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              An integrated enterprise engineering, planning, and strategic advisory
              demonstration platform designed around clarity, resilience, and measurable
              long-term outcomes.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5B96E0] mb-2.5">
                Executive Briefings (Demo)
              </h3>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm" noValidate>
                <label htmlFor="footer-newsletter" className="sr-only">
                  Business email
                </label>
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder="Enter business email"
                    className="w-full pl-9 pr-3 py-2.5 rounded-md bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#3979C9]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-medium text-white transition-colors inline-flex items-center gap-1.5 shrink-0"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
              {status === "error" && (
                <p className="text-xs text-rose-400 mt-1.5">
                  Please enter a valid business email address.
                </p>
              )}
              {status === "success" && (
                <p className="text-xs text-emerald-400 mt-1.5 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Demonstration subscription recorded. No email was transmitted.</span>
                </p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Solutions Catalog
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/consultation" className="hover:text-white transition-colors">
                  Request Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">
                Capabilities
              </h3>
              <ul className="space-y-2 text-sm text-white/75">
                {capabilitiesData.slice(0, 4).map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/capabilities#${c.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-white/10">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-2.5">
                Contact Desk
              </h3>
              <p className="text-xs text-white/60 leading-relaxed mb-2">
                {siteConfig.contact.notice}
              </p>
              <div className="text-sm text-white/80 space-y-1">
                <div>{siteConfig.contact.demoEmail}</div>
                <div className="text-xs text-white/55">{siteConfig.contact.demoHours}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-white/55">
          <div className="space-y-1">
            <p className="text-white/75 font-medium">{siteConfig.footerNotice}</p>
            <p>
              © {new Date().getFullYear()} WGM Group Concept · Crafted by{" "}
              <span className="text-white/80">{siteConfig.agencyCredit}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/8 hover:bg-white/15 text-white/80 hover:text-white transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
