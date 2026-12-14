"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  RevealSection,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { aboutData } from "@/data/about";
import { servicesData } from "@/data/services";

export function IntroAndServicesSection() {
  const featuredServices = servicesData.slice(0, 2);
  const supportingServices = servicesData.slice(2, 6);

  return (
    <>
      {/* SECTION C: COMPANY INTRODUCTION */}
      <section
        id="company-intro"
        className="relative py-24 sm:py-28 bg-white overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Split: Visual Composition */}
            <RevealSection className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-[#101D32]/12 border border-[#E1E6ED]">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Modern architectural and engineering studio conference table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[#101D32]/40 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Floating Glass Accent Card */}
              <div className="glass-panel-light rounded-xl p-5 sm:p-6 max-w-xs sm:max-w-sm mt-5 lg:mt-0 lg:absolute lg:-bottom-8 lg:-right-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3979C9] mb-1.5">
                  Strategic Philosophy
                </div>
                <p className="text-xs sm:text-sm text-[#182438] leading-relaxed font-medium">
                  Unifying technical precision, spatial foresight, and long-term stewardship
                  under a single accountable partner.
                </p>
              </div>
            </RevealSection>

            {/* Right Split: Editorial Narrative */}
            <RevealSection delay={0.12} className="lg:col-span-6 space-y-6 lg:pl-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9]">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                {aboutData.intro.eyebrow}
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101D32] leading-[1.12]">
                Driven by Purpose.
                <br />
                Defined by Excellence.
              </h2>

              <p className="text-base text-[#657386] leading-relaxed">
                {aboutData.intro.summary}
              </p>

              <div className="p-5 rounded-xl bg-[#F4F6F8] border-l-2 border-[#3979C9]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1">
                  Our Mission
                </div>
                <p className="text-sm text-[#182438]/85 leading-relaxed">
                  {aboutData.missionVision.mission}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#101D32] hover:text-[#3979C9] transition-colors"
                >
                  <span>Read More About Our Approach</span>
                  <span className="p-1.5 rounded-full bg-[#F4F6F8] group-hover:bg-[#3979C9] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* SECTION D: SERVICES & EXPERTISE */}
      <section className="relative py-24 sm:py-28 bg-[#F4F6F8] architectural-grid-light border-y border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#3979C9] mb-3">
                <span className="w-6 h-[1px] bg-[#3979C9]" />
                Services & Expertise
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101D32] leading-[1.12]">
                Expertise That Moves Business Forward.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white border border-[#E1E6ED] hover:border-[#3979C9] text-sm font-semibold text-[#101D32] hover:text-[#3979C9] transition-all shrink-0 self-start md:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealSection>

          {/* Featured 2-Column Large Cards */}
          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-7">
            {featuredServices.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative block h-[380px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#101D32] shadow-lg border border-[#E1E6ED]"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1425]/95 via-[#0B1425]/55 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider bg-[#3979C9]/25 text-[#DCE9FA] border border-[#3979C9]/40 backdrop-blur-md">
                        {service.category}
                      </span>
                      <span className="p-2 rounded-full bg-white/10 text-white group-hover:bg-[#3979C9] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-white group-hover:text-[#5B96E0] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/75 mt-2 line-clamp-2 max-w-xl">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Supporting 4-Column Cards */}
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportingServices.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex flex-col h-full rounded-xl bg-white border border-[#E1E6ED] hover:border-[#3979C9]/50 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#101D32]/8 transition-all duration-300"
                >
                  <div className="relative h-44 overflow-hidden bg-[#101D32]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1425]/60 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3979C9]">
                        {service.category}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#101D32] mt-1 group-hover:text-[#3979C9] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#657386] mt-2 line-clamp-3 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#E1E6ED] flex items-center justify-between text-xs font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                      <span>Explore Discipline</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
