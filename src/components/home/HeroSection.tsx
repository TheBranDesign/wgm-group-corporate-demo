"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Compass, Layers, ShieldCheck, ChevronDown } from "lucide-react";
import { MagneticButton, enterpriseEase } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[94vh] lg:min-h-screen flex items-center bg-[#0B1425] text-white overflow-hidden pt-24 pb-16"
    >
      {/* Background Image with Parallax & Zoom */}
      <motion.div
        style={reduceMotion ? undefined : { y: bgY, scale: bgScale }}
        initial={reduceMotion ? false : { scale: 1.12, opacity: 0.4 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 1.25, ease: enterpriseEase }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-architecture.jpg"
          alt="Modern enterprise headquarters and civic plaza at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Cinematic Overlays & Architectural Grid */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0B1425]/92 via-[#0B1425]/76 to-[#101D32]/58"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1425] via-transparent to-[#0B1425]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] architectural-grid opacity-45"
        aria-hidden="true"
      />

      {/* Ambient Blue Light Orb */}
      <div
        className="pointer-events-none absolute top-1/4 right-1/4 z-[1] w-[520px] h-[520px] rounded-full bg-[#3979C9]/20 blur-[140px]"
        aria-hidden="true"
      />

      {/* Main Content */}
      <motion.div
        style={reduceMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: enterpriseEase }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 backdrop-blur-md text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5B96E0]"
            >
              <span className="w-2 h-2 rounded-full bg-[#3979C9] animate-pulse" />
              <span>WGM Group · Enterprise Digital Concept</span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: enterpriseEase }}
              className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-bold tracking-tight leading-[1.06] text-white"
            >
              Building What Matters.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#DCE9FA] to-[#5B96E0]">
                Creating What&apos;s Next.
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: enterpriseEase }}
              className="text-base sm:text-lg text-white/78 leading-relaxed max-w-2xl"
            >
              Explore a commitment to expertise, meaningful solutions, and lasting results
              through a digital experience designed around progress, technical rigor, and
              enterprise performance.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: enterpriseEase }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton>
                <Link
                  href="/capabilities"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-semibold text-white shadow-xl shadow-[#3979C9]/30 transition-all"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/18 border border-white/20 backdrop-blur-md text-sm font-semibold text-white transition-all"
                >
                  <span>Start a Conversation</span>
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Floating Glass Information Panel */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: enterpriseEase }}
            className="lg:col-span-5"
          >
            <div className="glass-panel-dark rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5B96E0]">
                    Integrated Architecture
                  </span>
                  <h2 className="font-heading text-lg font-semibold text-white mt-0.5">
                    Multidisciplinary Delivery Model
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#3979C9]/20 text-[#5B96E0] border border-[#3979C9]/30">
                  Demo Concept
                </span>
              </div>

              <div className="space-y-4">
                <Link
                  href="/services"
                  className="group flex items-start gap-3.5 p-3 rounded-lg hover:bg-white/8 transition-colors"
                >
                  <div className="p-2 rounded-md bg-[#3979C9]/20 text-[#5B96E0] shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white group-hover:text-[#5B96E0] transition-colors">
                      Engineering & Planning Precision
                    </div>
                    <p className="text-xs text-white/65 mt-0.5">
                      Civil infrastructure, land planning, water stewardship, and spatial GIS.
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all mt-1" />
                </Link>

                <Link
                  href="/projects"
                  className="group flex items-start gap-3.5 p-3 rounded-lg hover:bg-white/8 transition-colors"
                >
                  <div className="p-2 rounded-md bg-[#3979C9]/20 text-[#5B96E0] shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white group-hover:text-[#5B96E0] transition-colors">
                      Illustrative Project Portfolio
                    </div>
                    <p className="text-xs text-white/65 mt-0.5">
                      Explore civic, commercial, and environmental case study concepts.
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all mt-1" />
                </Link>

                <Link
                  href="/products"
                  className="group flex items-start gap-3.5 p-3 rounded-lg hover:bg-white/8 transition-colors"
                >
                  <div className="p-2 rounded-md bg-[#3979C9]/20 text-[#5B96E0] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white group-hover:text-[#5B96E0] transition-colors">
                      Scoped Advisory & Diagnostics
                    </div>
                    <p className="text-xs text-white/65 mt-0.5">
                      Interactive solutions catalog with feasibility & GIS packages.
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all mt-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#company-intro"
        aria-label="Scroll to company introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-white/60 hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-[#5B96E0]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
