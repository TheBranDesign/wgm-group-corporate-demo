"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { productsData, productCategories } from "@/data/products";
import { useAppUI } from "@/context/CartContext";

export default function ProductsPage() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const { addItem } = useAppUI();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return productsData.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <>
      <PageHeader
        eyebrow="Solutions & Advisory Catalog"
        title="Fixed-Scope Diagnostics & Digital Toolkits."
        description="Illustrative commerce-ready catalog designed for advisory packages, spatial baseline assessments, and consultation requests. No live payment processing is active."
        breadcrumbs={[{ label: "Solutions" }]}
      />

      <section className="py-16 sm:py-20 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          {/* Search & Category Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Solution categories">
              {productCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    category === cat
                      ? "bg-[#101D32] text-white"
                      : "bg-white text-[#657386] border border-[#E1E6ED] hover:text-[#101D32]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#657386] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search packages or SKU..."
                aria-label="Search solutions"
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white border border-[#E1E6ED] text-center text-[#657386]">
              No solutions matched your filter criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((product) => (
                <div
                  key={product.slug}
                  className="group flex flex-col rounded-2xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative h-52 bg-[#101D32] overflow-hidden block"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#0B1425]/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white">
                      {product.category}
                    </span>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#657386] mb-1.5">
                        <span>{product.sku}</span>
                        <span>{product.timeline}</span>
                      </div>
                      <Link href={`/products/${product.slug}`}>
                        <h2 className="font-heading text-lg font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                          {product.title}
                        </h2>
                      </Link>
                      <p className="text-sm text-[#657386] mt-2 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E1E6ED] flex items-center justify-between gap-3">
                      <div>
                        <div className="font-heading text-xl font-bold text-[#101D32]">
                          ${product.price.toLocaleString()}
                        </div>
                        <div className="text-[10px] text-[#657386]">
                          {product.billingUnit}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/products/${product.slug}`}
                          aria-label={`View ${product.title}`}
                          className="p-2.5 rounded-md border border-[#E1E6ED] text-[#101D32] hover:border-[#3979C9]"
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => addItem(product, 1)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-xs font-semibold text-white transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
