"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { enterpriseEase } from "@/components/motion/MotionPrimitives";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Crumb[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-[#0B1425] text-white pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 architectural-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 -right-24 w-[480px] h-[480px] rounded-full bg-[#3979C9]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#172A43]/80 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/60">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={reduceMotion ? false : { opacity: 1, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: enterpriseEase }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5B96E0] mb-4">
            <span className="w-6 h-[1px] bg-[#3979C9]" />
            {eyebrow}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-5">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
