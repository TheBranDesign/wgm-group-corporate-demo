"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowRight, ShieldAlert } from "lucide-react";
import { useAppUI } from "@/context/CartContext";
import { enterpriseEase } from "@/components/motion/MotionPrimitives";

export function CartDrawer() {
  const { items, subtotal, isCartOpen, closeCart, updateQuantity, removeItem, clearCart } =
    useAppUI();
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "checkout" | "confirmed">("cart");
  const [orgName, setOrgName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [formError, setFormError] = useState("");

  const handleClose = () => {
    closeCart();
    setTimeout(() => {
      if (checkoutStep === "confirmed") setCheckoutStep("cart");
    }, 300);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setFormError("Please enter an organization name and valid business email.");
      return;
    }
    setFormError("");
    clearCart();
    setCheckoutStep("confirmed");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Solutions Cart">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#0B1425]/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: enterpriseEase }}
            className="relative z-10 w-full max-w-md bg-white text-[#182438] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E1E6ED] flex items-center justify-between bg-[#F4F6F8]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#3979C9]" />
                <div>
                  <h2 className="font-heading text-base font-bold text-[#101D32]">
                    {checkoutStep === "cart" && "Solutions Scope Cart"}
                    {checkoutStep === "checkout" && "Demo Scope Submission"}
                    {checkoutStep === "confirmed" && "Demonstration Request Logged"}
                  </h2>
                  <p className="text-[11px] text-[#657386]">
                    Illustrative commerce & scoping workflow
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart"
                className="p-2 rounded-md text-[#657386] hover:text-[#101D32] hover:bg-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === "confirmed" ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#101D32]">
                    Demonstration Order Recorded
                  </h3>
                  <p className="text-sm text-[#657386] leading-relaxed">
                    Thank you, <span className="font-semibold text-[#101D32]">{orgName}</span>. This
                    interactive checkout demonstrates WGM Group&apos;s scoped advisory & solutions
                    cart flow. No live payment was processed and no external transmission occurred.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("cart");
                      closeCart();
                    }}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#101D32] text-white text-sm font-medium hover:bg-[#172A43]"
                  >
                    Return to Website
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#F4F6F8] text-[#657386] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#101D32]">
                    Your solutions scope is empty
                  </h3>
                  <p className="text-sm text-[#657386] max-w-xs mx-auto">
                    Explore our illustrative fixed-scope advisory diagnostics and digital toolkits.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#3979C9] text-white text-sm font-medium hover:bg-[#2F68B0]"
                  >
                    <span>Browse Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : checkoutStep === "cart" ? (
                <div className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.slug}
                      className="flex gap-4 p-3.5 rounded-lg border border-[#E1E6ED] bg-white"
                    >
                      <div className="relative w-20 h-20 rounded-md overflow-hidden shrink-0 bg-[#101D32]">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeCart}
                            className="text-sm font-semibold text-[#101D32] hover:text-[#3979C9] line-clamp-1"
                          >
                            {product.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(product.slug)}
                            aria-label={`Remove ${product.title}`}
                            className="text-[#657386] hover:text-rose-600 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#657386] mt-0.5">{product.sku}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E1E6ED] rounded-md">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.slug, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#182438] hover:bg-[#F4F6F8]"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-semibold">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.slug, quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#182438] hover:bg-[#F4F6F8]"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#101D32]">
                            ${(product.price * quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="demo-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div className="p-3.5 rounded-lg bg-[#F4F6F8] border border-[#E1E6ED] flex items-start gap-2.5 text-xs text-[#657386]">
                    <ShieldAlert className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                    <span>
                      Demonstration checkout only. Live payment processing is disabled until
                      authorized client credentials are configured.
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                      Organization Name *
                    </label>
                    <input
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="e.g., Meridian Municipal Authority"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                    />
                  </div>
                  {formError && <p className="text-xs text-rose-600">{formError}</p>}
                </form>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && checkoutStep !== "confirmed" && (
              <div className="p-6 border-t border-[#E1E6ED] bg-[#F4F6F8] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#657386]">Illustrative Scope Estimate</span>
                  <span className="font-heading text-xl font-bold text-[#101D32]">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                {checkoutStep === "cart" ? (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/consultation"
                      onClick={closeCart}
                      className="text-center px-4 py-2.5 rounded-md border border-[#101D32]/20 text-sm font-medium text-[#101D32] hover:bg-white transition-colors"
                    >
                      Custom Quote
                    </Link>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("checkout")}
                      className="px-4 py-2.5 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-medium text-white transition-colors"
                    >
                      Demo Checkout
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("cart")}
                      className="px-4 py-2.5 rounded-md border border-[#101D32]/20 text-sm font-medium text-[#101D32] hover:bg-white"
                    >
                      Back to Cart
                    </button>
                    <button
                      type="submit"
                      form="demo-checkout-form"
                      className="px-4 py-2.5 rounded-md bg-[#101D32] hover:bg-[#172A43] text-sm font-medium text-white"
                    >
                      Submit Demo Scope
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
