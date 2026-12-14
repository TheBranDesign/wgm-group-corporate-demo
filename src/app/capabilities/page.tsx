import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { capabilitiesData } from "@/data/capabilities";
import { aboutData } from "@/data/about";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Interactive capability overview, multidisciplinary engineering process, and delivery methodology.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities & Process"
        title="Technical Depth Across Every Project Lifecycle."
        description="Explore how our illustrative capability domains connect spatial planning, civil infrastructure, environmental stewardship, and capital governance."
        breadcrumbs={[{ label: "Capabilities" }]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
          {capabilitiesData.map((cap, idx) => (
            <div
              key={cap.slug}
              id={cap.slug}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#E1E6ED] last:border-b-0 last:pb-0"
            >
              <div
                className={`lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E1E6ED] shadow-lg ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={cap.image}
                  alt={cap.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
                  {cap.eyebrow}
                </span>
                <h2 className="font-heading text-3xl font-bold text-[#101D32]">
                  {cap.title}
                </h2>
                <p className="text-base font-medium text-[#182438]">{cap.headline}</p>
                <p className="text-sm sm:text-base text-[#657386] leading-relaxed">
                  {cap.description}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {cap.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#182438]">
                      <CheckCircle2 className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/consultation"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3979C9] hover:text-[#101D32]"
                  >
                    <span>Engage This Capability</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#F4F6F8] border-t border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3979C9]">
              Professional Process
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#101D32] mt-2">
              Structured Execution From Discovery to Commissioning.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.approachPhases.map((p) => (
              <div
                key={p.phase}
                className="p-6 rounded-xl bg-white border border-[#E1E6ED]"
              >
                <span className="font-heading text-xl font-bold text-[#3979C9]">
                  {p.phase}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#101D32] mt-2 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-[#657386] leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
