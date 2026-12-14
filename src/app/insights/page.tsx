"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { insightsData, articleCategories } from "@/data/insights";

export default function InsightsPage() {
  const [category, setCategory] = useState<string>("All");

  const filtered =
    category === "All"
      ? insightsData
      : insightsData.filter((a) => a.category === category);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <PageHeader
        eyebrow="Insights & Editorial"
        title="Perspectives on Infrastructure, Planning & Strategy."
        description="Demonstration briefings exploring spatial digital twins, resilient stormwater design, phased master planning, and capital governance."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="py-16 sm:py-20 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article categories">
            {articleCategories.map((cat) => (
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

          {featured && (
            <Link
              href={`/insights/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-[#E1E6ED] shadow-md hover:shadow-xl transition-all"
            >
              <div className="lg:col-span-6 relative min-h-[260px] bg-[#101D32] overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="lg:col-span-6 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-[#657386] mb-3">
                    <span className="font-semibold uppercase tracking-wider text-[#3979C9]">
                      {featured.category}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featured.readingTime}
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#657386] mt-3 leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E1E6ED] inline-flex items-center gap-2 text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {rest.map((article) => (
                <Link
                  key={article.slug}
                  href={`/insights/${article.slug}`}
                  className="group flex flex-col rounded-2xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative h-48 bg-[#101D32] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#657386] mb-2">
                        <span className="font-semibold uppercase tracking-wider text-[#3979C9]">
                          {article.category}
                        </span>
                        <span>·</span>
                        <span>{article.readingTime}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#657386] mt-2 line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#E1E6ED] flex items-center justify-between text-xs font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                      <span>Read Briefing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
