"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { RevealSection, enterpriseEase } from "@/components/motion/MotionPrimitives";
import { projectsData, projectCategories } from "@/data/projects";
import { aboutData } from "@/data/about";

export function PortfolioAndValuesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const featured = filteredProjects[0];
  const supporting = filteredProjects.slice(1, 5);

  return (
    <>
      {/* SECTION G: PROJECT PORTFOLIO */}
      <section className="relative py-24 sm:py-28 bg-[#F4F6F8] border-y border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9] mb-3">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                Illustrative Portfolio
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101D32] leading-[1.12]">
                Experience That Speaks for Itself.
              </h2>
              <p className="text-sm sm:text-base text-[#657386] mt-3">
                Demonstration case studies illustrating our multidisciplinary engineering,
                planning, and civic architecture framework.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white border border-[#E1E6ED] hover:border-[#3979C9] text-sm font-semibold text-[#101D32] hover:text-[#3979C9] transition-all shrink-0 self-start lg:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#101D32] text-white shadow-md"
                      : "bg-white text-[#657386] border border-[#E1E6ED] hover:text-[#101D32] hover:border-[#101D32]/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: enterpriseEase }}
              className="space-y-7"
            >
              {/* Featured Project */}
              {featured && (
                <Link
                  href={`/projects/${featured.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-[#E1E6ED] shadow-md hover:shadow-xl transition-all"
                >
                  <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] bg-[#101D32] overflow-hidden">
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider bg-[#F4F6F8] text-[#3979C9]">
                          {featured.category}
                        </span>
                        <span className="text-[11px] font-medium text-[#657386]">
                          {featured.locationLabel}
                        </span>
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                        {featured.title}
                      </h3>
                      <p className="text-sm text-[#657386] mt-3 leading-relaxed">
                        {featured.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {featured.disciplines.map((d) => (
                          <span
                            key={d}
                            className="px-2.5 py-1 rounded bg-[#F4F6F8] border border-[#E1E6ED] text-[11px] text-[#182438]"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#E1E6ED] flex items-center justify-between text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                      <span>Read Case Study Concept</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              )}

              {/* Supporting Projects Grid */}
              {supporting.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {supporting.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group flex flex-col rounded-xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-lg transition-all"
                    >
                      <div className="relative h-44 bg-[#101D32] overflow-hidden">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3979C9]">
                            {project.category}
                          </span>
                          <h4 className="font-heading text-base font-bold text-[#101D32] mt-1 group-hover:text-[#3979C9] transition-colors">
                            {project.title}
                          </h4>
                          <p className="text-xs text-[#657386] mt-2 line-clamp-2">
                            {project.summary}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-[#E1E6ED] flex items-center justify-between text-xs font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                          <span>Inspect Concept</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION H: OUR VALUES */}
      <section className="relative py-24 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <RevealSection className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9]">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                Mission, Vision & Values
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101D32] leading-[1.12]">
                Principled Stewardship in Every Engagement.
              </h2>
              <div className="space-y-4 pt-2">
                <div className="p-5 rounded-xl bg-[#101D32] text-white">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B96E0] mb-1.5">
                    Our Mission
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {aboutData.missionVision.mission}
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3979C9] mb-1.5">
                    Our Vision
                  </div>
                  <p className="text-sm text-[#182438] leading-relaxed">
                    {aboutData.missionVision.vision}
                  </p>
                </div>
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {aboutData.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="p-6 rounded-xl border border-[#E1E6ED] bg-white hover:border-[#3979C9]/40 hover:shadow-lg hover:shadow-[#101D32]/5 transition-all"
                >
                  <span className="font-heading text-xs font-bold text-[#3979C9] tracking-widest">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#101D32] mt-2 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#657386] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
