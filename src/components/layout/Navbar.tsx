"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Compass,
  Layers,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";
import { useAppUI } from "@/context/CartContext";
import { enterpriseEase } from "@/components/motion/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openCart, openSearch } = useAppUI();

  const isDarkHeroPage = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const useSolidNav = scrolled || !isDarkHeroPage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidNav
          ? "glass-nav-scrolled py-3"
          : "bg-gradient-to-b from-[#0B1425]/80 via-[#0B1425]/40 to-transparent py-5"
      }`}
      onMouseLeave={() => setMegaMenuOpen(false)}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Wordmark */}
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3979C9] rounded-md"
          aria-label="WGM Group Home"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {siteConfig.navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setMegaMenuOpen(true)}
                >
                  <button
                    type="button"
                    aria-expanded={megaMenuOpen}
                    onClick={() => setMegaMenuOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13.5px] font-medium rounded-md transition-colors ${
                      active || megaMenuOpen
                        ? "text-white bg-white/10"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        megaMenuOpen ? "rotate-180 text-[#5B96E0]" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-[13.5px] font-medium rounded-md transition-colors ${
                  active
                    ? "text-white bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/products"
            className={`px-3.5 py-2 text-[13.5px] font-medium rounded-md transition-colors ${
              pathname.startsWith("/products")
                ? "text-white bg-white/10"
                : "text-white/80 hover:text-white hover:bg-white/5"
            }`}
          >
            Solutions
          </Link>
        </nav>

        {/* Right: Actions & CTAs */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search site"
            title="Search (Ctrl+K)"
            className="p-2 text-white/75 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open Solutions Cart"
            className="relative p-2 text-white/75 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#3979C9] text-white text-[10px] font-semibold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="px-3.5 py-2 text-[13.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            Contact Us
          </Link>

          <Link
            href="/consultation"
            className="inline-flex items-center gap-2 px-4 py-2 text-[13.5px] font-medium text-white bg-[#3979C9] hover:bg-[#4989D9] rounded-md shadow-lg shadow-[#3979C9]/25 transition-all"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search site"
            className="p-2 text-white/80 hover:text-white rounded-md"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open Solutions Cart"
            className="relative p-2 text-white/80 hover:text-white rounded-md"
          >
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#3979C9] text-white text-[10px] font-semibold flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 text-white hover:bg-white/10 rounded-md"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Interactive Mega Menu (Desktop) */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: enterpriseEase }}
            className="hidden lg:block absolute left-0 right-0 top-full pt-2 px-8"
          >
            <div className="mx-auto max-w-6xl bg-[#0B1425]/96 backdrop-blur-2xl border border-white/15 shadow-2xl rounded-xl p-6 text-white">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-8">
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-white/10">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#5B96E0] font-semibold">
                      Disciplines & Services
                    </span>
                    <Link
                      href="/services"
                      className="text-xs text-white/75 hover:text-white inline-flex items-center gap-1"
                    >
                      View all services <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {servicesData.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="group p-3 rounded-lg hover:bg-white/8 border border-transparent hover:border-white/10 transition-all"
                      >
                        <div className="text-[11px] uppercase tracking-wider text-[#5B96E0] mb-0.5">
                          {srv.category}
                        </div>
                        <div className="text-sm font-semibold text-white group-hover:text-[#5B96E0] transition-colors flex items-center justify-between">
                          <span>{srv.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </div>
                        <p className="text-xs text-white/65 line-clamp-1 mt-1">
                          {srv.shortDescription}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4 bg-white/5 rounded-lg p-5 border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B96E0] mb-2">
                      <Compass className="w-4 h-4" />
                      <span>Integrated Delivery</span>
                    </div>
                    <h4 className="text-base font-semibold text-white mb-2">
                      From Feasibility to Turnkey Execution
                    </h4>
                    <p className="text-xs text-white/70 leading-relaxed mb-4">
                      Explore our interactive capability matrix or scope a fixed-fee advisory diagnostic.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Link
                      href="/capabilities"
                      className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#5B96E0]" />
                        Capability Matrix
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/consultation"
                      className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-xs font-medium text-white transition-colors"
                    >
                      <span>Start a Consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: enterpriseEase }}
            className="lg:hidden bg-[#0B1425]/98 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <nav aria-label="Mobile Navigation" className="px-5 py-6 space-y-1">
              {[...siteConfig.navigation, { label: "Solutions & Catalog", href: "/products" }].map(
                (item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#3979C9]/20 text-white border-l-2 border-[#3979C9]"
                          : "text-white/80 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }
              )}
              <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <Link
                  href="/contact"
                  className="text-center px-4 py-2.5 rounded-md border border-white/20 text-sm font-medium text-white hover:bg-white/10"
                >
                  Contact Us
                </Link>
                <Link
                  href="/consultation"
                  className="text-center px-4 py-2.5 rounded-md bg-[#3979C9] text-sm font-medium text-white hover:bg-[#4989D9]"
                >
                  Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
