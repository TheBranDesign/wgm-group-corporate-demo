"use client";

import React, { useState, use } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingBag, Plus, Minus, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { productsData } from "@/data/products";
import { useAppUI } from "@/context/CartContext";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product: slug } = use(params);
  const product = productsData.find((p) => p.slug === slug);
  const { addItem } = useAppUI();
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${product.category} · ${product.sku}`}
        title={product.title}
        description={product.shortDescription}
        breadcrumbs={[
          { label: "Solutions", href: "/products" },
          { label: product.title },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E1E6ED] bg-[#101D32] shadow-lg">
              <Image
                src={product.gallery[selectedImage] || product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="flex gap-3">
                {product.gallery.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i
                        ? "border-[#3979C9]"
                        : "border-[#E1E6ED] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Scope Cart */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#3979C9]">
                {product.billingUnit}
              </div>
              <div className="font-heading text-3xl font-bold text-[#101D32] mt-1">
                ${product.price.toLocaleString()}
              </div>
              <div className="text-xs text-[#657386] mt-1">
                Estimated Delivery Window: {product.timeline}
              </div>
            </div>

            <p className="text-base text-[#657386] leading-relaxed">
              {product.fullDescription}
            </p>

            <div className="p-6 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED] space-y-3">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#101D32]">
                Included Deliverables
              </h2>
              <ul className="space-y-2.5">
                {product.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#182438]">
                    <CheckCircle2 className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center border border-[#E1E6ED] rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#101D32] hover:bg-[#F4F6F8]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-3 text-[#101D32] hover:bg-[#F4F6F8]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, qty)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-semibold text-white transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Scope Cart</span>
              </button>

              <Link
                href="/consultation"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101D32] hover:text-[#3979C9]"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
