"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useAppUI } from "@/context/CartContext";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { productsData } from "@/data/products";
import { insightsData } from "@/data/insights";
import { capabilitiesData } from "@/data/capabilities";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useAppUI();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...servicesData.map((s) => ({
        type: "Service",
        title: s.title,
        subtitle: s.category,
        href: `/services/${s.slug}`,
      })),
      ...capabilitiesData.map((c) => ({
        type: "Capability",
        title: c.title,
        subtitle: c.eyebrow,
        href: `/capabilities#${c.slug}`,
      })),
      ...projectsData.map((p) => ({
        type: "Project",
        title: p.title,
        subtitle: p.category,
        href: `/projects/${p.slug}`,
      })),
      ...productsData.map((pr) => ({
        type: "Solution",
        title: pr.title,
        subtitle: `${pr.category} · $${pr.price.toLocaleString()}`,
        href: `/products/${pr.slug}`,
      })),
      ...insightsData.map((a) => ({
        type: "Insight",
        title: a.title,
        subtitle: `${a.category} · ${a.readingTime}`,
        href: `/insights/${a.slug}`,
      })),
    ];

    if (!q) return all.slice(0, 7);
    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center pt-20 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Global Search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#0B1425]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-[#E1E6ED] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E1E6ED]">
              <Search className="w-5 h-5 text-[#3979C9] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, capabilities, projects, solutions, insights..."
                className="w-full text-sm text-[#182438] placeholder:text-[#657386] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1.5 rounded-md text-[#657386] hover:text-[#101D32] hover:bg-[#F4F6F8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-[#E1E6ED]/60">
              {results.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#657386]">
                  No matching resources found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item) => (
                  <Link
                    key={`${item.type}-${item.href}`}
                    href={item.href}
                    onClick={closeSearch}
                    className="flex items-center justify-between px-5 py-3.5 hover:bg-[#F4F6F8] transition-colors group"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#3979C9] mb-0.5">
                        {item.type}
                      </span>
                      <div className="text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#657386]">{item.subtitle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#657386] group-hover:text-[#3979C9] group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
