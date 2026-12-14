import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { aboutData } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Explore the purpose, mission, vision, core values, and multidisciplinary approach of the WGM Group enterprise demonstration concept.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About WGM Group"
        title="Driven by Purpose. Defined by Excellence."
        description={aboutData.intro.summary}
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Company Introduction */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-[#E1E6ED]">
            <Image
              src="/images/about-studio.jpg"
              alt="Collaborative architectural and engineering studio"
              fill
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
              Our Philosophy
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101D32]">
              Built for Long-Term Institutional Value.
            </h2>
            <p className="text-base text-[#657386] leading-relaxed">
              {aboutData.intro.philosophy}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED]">
                <h3 className="font-heading text-sm font-bold text-[#101D32] uppercase tracking-wider mb-2">
                  Our Mission
                </h3>
                <p className="text-xs sm:text-sm text-[#657386] leading-relaxed">
                  {aboutData.missionVision.mission}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#101D32] text-white">
                <h3 className="font-heading text-sm font-bold text-[#5B96E0] uppercase tracking-wider mb-2">
                  Our Vision
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {aboutData.missionVision.vision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#F4F6F8] border-y border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
              Core Values
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#101D32] mt-2">
              Standards That Anchor Every Decision.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.values.map((val, i) => (
              <div
                key={val.title}
                className="p-6 rounded-xl bg-white border border-[#E1E6ED] shadow-sm"
              >
                <span className="font-heading text-xs font-bold text-[#3979C9]">0{i + 1}</span>
                <h3 className="font-heading text-lg font-bold text-[#101D32] mt-2 mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-[#657386] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Framework (Illustrative) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
                Governance & Leadership
              </span>
              <h2 className="font-heading text-3xl font-bold text-[#101D32] mt-2">
                Executive Leadership Structure
              </h2>
            </div>
            <p className="text-xs text-[#657386] max-w-md bg-[#F4F6F8] px-4 py-2.5 rounded-lg border border-[#E1E6ED]">
              {aboutData.leadershipFramework.notice}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.leadershipFramework.roles.map((leader) => (
              <div
                key={leader.role}
                className="p-6 rounded-xl border border-[#E1E6ED] bg-[#F4F6F8]/60 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#101D32] text-[#5B96E0] flex items-center justify-center font-heading font-bold text-sm mb-4">
                    WGM
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#101D32]">
                    {leader.role}
                  </h3>
                  <div className="text-xs font-semibold text-[#3979C9] mt-1 mb-3">
                    {leader.focus}
                  </div>
                  <p className="text-sm text-[#657386] leading-relaxed">{leader.bio}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E1E6ED] text-[11px] text-[#657386]">
                  Illustrative Role Profile
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Approach */}
      <section className="py-20 bg-[#0B1425] text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5B96E0]">
              Our Approach
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mt-2">
              A Four-Stage Delivery Cadence.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.approachPhases.map((step) => (
              <div
                key={step.phase}
                className="p-6 rounded-xl glass-panel-dark flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading text-2xl font-bold text-[#5B96E0]">
                    {step.phase}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-white mt-3 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed">{step.detail}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs text-[#5B96E0]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Stage-Gate Verified</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-semibold text-white transition-colors"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/15 border border-white/20 text-sm font-semibold text-white transition-colors"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
