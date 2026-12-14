"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShoppingBag,
  Clock,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import {
  RevealSection,
  MagneticButton,
  enterpriseEase,
} from "@/components/motion/MotionPrimitives";
import { productsData } from "@/data/products";
import { insightsData } from "@/data/insights";
import { aboutData } from "@/data/about";
import { useAppUI } from "@/context/CartContext";

export function SolutionsInsightsTestimonialsCTA() {
  const { addItem } = useAppUI();
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const featuredProducts = productsData.slice(0, 3);
  const featuredArticle = insightsData[0];
  const recentArticles = insightsData.slice(1, 4);
  const testimonials = aboutData.testimonialsDemo.items;
  const activeTestimonial = testimonials[testimonialIdx];

  return (
    <>
      {/* SECTION I: PRODUCTS & SOLUTIONS (FLEXIBLE COMMERCE ARCHITECTURE) */}
      <section className="relative py-24 sm:py-28 bg-[#F4F6F8] border-y border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9] mb-3">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                Solutions & Advisory Packages
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101D32] leading-[1.12]">
                Fixed-Scope Diagnostics & Digital Toolkits.
              </h2>
              <p className="text-sm sm:text-base text-[#657386] mt-3">
                Illustrative commerce-ready catalog supporting direct scope requests, advisory
                packages, and consultation bookings.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#101D32] hover:bg-[#172A43] text-sm font-semibold text-white transition-colors shrink-0 self-start md:self-auto"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className="group flex flex-col rounded-2xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-48 bg-[#101D32] overflow-hidden block"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0B1425]/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white">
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
                      <h3 className="font-heading text-lg font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    <p className="text-xs sm:text-sm text-[#657386] mt-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E1E6ED] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-heading text-lg font-bold text-[#101D32]">
                        ${product.price.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-[#657386]">Illustrative Scope</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addItem(product, 1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-xs font-semibold text-white transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Scope</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION J: INSIGHTS & RESOURCES */}
      <section className="relative py-24 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9] mb-3">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                Insights & Briefings
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101D32] leading-[1.12]">
                Perspectives on Engineering & Strategy.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101D32] hover:text-[#3979C9] transition-colors"
            >
              <span>All Insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Article */}
            {featuredArticle && (
              <Link
                href={`/insights/${featuredArticle.slug}`}
                className="lg:col-span-6 group rounded-2xl overflow-hidden border border-[#E1E6ED] bg-white shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-64 sm:h-72 bg-[#101D32] overflow-hidden">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-[#657386] mb-3">
                      <span className="font-semibold uppercase tracking-wider text-[#3979C9]">
                        {featuredArticle.category}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredArticle.readingTime}
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-sm text-[#657386] mt-3 leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E1E6ED] inline-flex items-center gap-2 text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                    <span>Read Briefing</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            )}

            {/* Recent Articles */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              {recentArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col sm:flex-row gap-5 p-5 rounded-xl border border-[#E1E6ED] bg-[#F4F6F8]/60 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="relative w-full sm:w-36 h-32 sm:h-auto rounded-lg overflow-hidden shrink-0 bg-[#101D32]">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 text-[11px] text-[#657386] mb-1.5">
                        <span className="font-semibold uppercase tracking-wider text-[#3979C9]">
                          {article.category}
                        </span>
                        <span>·</span>
                        <span>{article.readingTime}</span>
                      </div>
                      <h4 className="font-heading text-base font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-xs text-[#657386] mt-1.5 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION K: TESTIMONIALS DEMONSTRATION SLIDER */}
      <section className="relative py-20 sm:py-24 bg-[#F4F6F8] border-t border-[#E1E6ED]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-2xl bg-white border border-[#E1E6ED] p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E1E6ED]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
                  Client Endorsement Layout (Demo)
                </span>
                <p className="text-xs text-[#657386] mt-1">
                  {aboutData.testimonialsDemo.notice}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx(
                      (prev) => (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  className="p-2.5 rounded-md border border-[#E1E6ED] hover:border-[#3979C9] text-[#101D32] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % testimonials.length)
                  }
                  className="p-2.5 rounded-md border border-[#E1E6ED] hover:border-[#3979C9] text-[#101D32] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: enterpriseEase }}
                className="space-y-6"
              >
                <Quote className="w-8 h-8 text-[#3979C9]/40" />
                <blockquote className="font-heading text-xl sm:text-2xl font-semibold text-[#101D32] leading-snug">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <div className="text-sm font-bold text-[#101D32]">
                      {activeTestimonial.attribution}
                    </div>
                    <div className="text-xs text-[#657386]">
                      {activeTestimonial.sector}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`View testimonial ${idx + 1}`}
                        onClick={() => setTestimonialIdx(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === testimonialIdx
                            ? "w-6 bg-[#3979C9]"
                            : "w-2 bg-[#E1E6ED]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION L: FINAL CTA */}
      <section className="relative py-24 sm:py-32 bg-[#0B1425] text-white overflow-hidden">
        <div className="absolute inset-0 architectural-grid opacity-45" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[360px] rounded-full bg-[#3979C9]/20 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center space-y-7">
          <RevealSection>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5B96E0] mb-4">
              <span className="w-6 h-[1px] bg-[#3979C9]" />
              Initiate a Partnership
              <span className="w-6 h-[1px] bg-[#3979C9]" />
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-[1.1]">
              Let&apos;s Build Something Meaningful Together.
            </h2>
            <p className="text-base sm:text-lg text-white/75 mt-5 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s explore how the right expertise, collaboration, and solutions can support
              your next business objective.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-8">
              <MagneticButton>
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-semibold text-white shadow-xl shadow-[#3979C9]/30 transition-all"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-white/10 hover:bg-white/18 border border-white/20 backdrop-blur-md text-sm font-semibold text-white transition-all"
                >
                  <span>Contact Our Team</span>
                </Link>
              </MagneticButton>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
