"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  RevealSection,
  StaggerGroup,
  StaggerItem,
  SpotlightCard,
  enterpriseEase,
} from "@/components/motion/MotionPrimitives";
import { aboutData } from "@/data/about";
import { capabilitiesData } from "@/data/capabilities";

export function WhyAndCapabilitiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeCap = capabilitiesData[activeIndex];

  return (
    <>
      {/* SECTION E: WHY CHOOSE WGM GROUP */}
      <section className="relative py-24 sm:py-28 bg-[#0B1425] text-white overflow-hidden">
        <div className="absolute inset-0 architectural-grid opacity-45" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full bg-[#3979C9]/15 blur-[140px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="max-w-2xl mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5B96E0] mb-3">
              <span className="w-6 h-[1px] bg-[#3979C9]" />
              Why WGM Group
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.12]">
              Built on Expertise. Focused on Results.
            </h2>
            <p className="text-base text-white/70 mt-4 leading-relaxed">
              Four foundational pillars guide every planning study, engineering deliverable, and
              executive advisory engagement.
            </p>
          </RevealSection>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.whyChoose.map((item) => (
              <StaggerItem key={item.number}>
                <SpotlightCard className="h-full rounded-2xl glass-panel-dark p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-heading text-2xl font-bold text-[#5B96E0]">
                        {item.number}
                      </span>
                      <span className="h-[1px] flex-1 ml-4 bg-gradient-to-r from-[#3979C9]/60 to-transparent" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/10 text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Enterprise Standard
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION F: INTERACTIVE CAPABILITIES */}
      <section className="relative py-24 sm:py-28 bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9] mb-3">
              <span className="w-6 h-[1px] bg-[#3979C9]" />
              Interactive Capability Matrix
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101D32] leading-[1.12]">
              Integrated Systems Across Every Phase.
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {capabilitiesData.map((cap, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={cap.slug}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`relative text-left p-5 rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "bg-[#101D32] text-white border-[#101D32] shadow-xl shadow-[#101D32]/15"
                        : "bg-[#F4F6F8] text-[#182438] border-[#E1E6ED] hover:bg-white hover:border-[#3979C9]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] mb-1 ${
                            isActive ? "text-[#5B96E0]" : "text-[#3979C9]"
                          }`}
                        >
                          {cap.eyebrow}
                        </div>
                        <div className="font-heading text-base sm:text-lg font-bold">
                          {cap.title}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isActive
                            ? "text-[#5B96E0] translate-x-0.5"
                            : "text-[#657386]"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Dynamic Showcase */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCap.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: enterpriseEase }}
                  className="h-full rounded-2xl border border-[#E1E6ED] bg-[#F4F6F8] overflow-hidden flex flex-col shadow-lg"
                >
                  <div className="relative h-64 sm:h-72 bg-[#101D32]">
                    <Image
                      src={activeCap.image}
                      alt={activeCap.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1425]/85 via-[#0B1425]/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B96E0]">
                          {activeCap.deliverableFocus}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-white mt-1">
                          {activeCap.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
                    <div className="space-y-4">
                      <h4 className="font-heading text-xl font-bold text-[#101D32]">
                        {activeCap.headline}
                      </h4>
                      <p className="text-sm sm:text-base text-[#657386] leading-relaxed">
                        {activeCap.description}
                      </p>
                      <ul className="space-y-2.5 pt-2">
                        {activeCap.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-[#182438]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#E1E6ED] flex flex-wrap items-center justify-between gap-4">
                      <Link
                        href={`/capabilities#${activeCap.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#101D32] hover:bg-[#172A43] text-sm font-semibold text-white transition-colors"
                      >
                        <span>Explore Capability</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/consultation"
                        className="text-sm font-semibold text-[#3979C9] hover:text-[#101D32] transition-colors"
                      >
                        Discuss a Project Scope →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
