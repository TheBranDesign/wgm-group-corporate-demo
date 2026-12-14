import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the WGM Group demonstration website concept.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms of Use"
        description="Terms governing the review and use of this independent enterprise website concept."
        breadcrumbs={[{ label: "Terms of Use" }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#657386] leading-relaxed">
          <div className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED] text-xs sm:text-sm text-[#182438]">
            <strong>Concept Verification Notice:</strong> Independent website concept prepared
            by The Brand Design. Content, pricing, project case studies, and company details are
            illustrative and subject to formal client verification.
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#101D32]">
              1. Illustrative Content
            </h2>
            <p>
              All service packages, case study concepts, and editorial articles presented on this
              demonstration platform are illustrative representations designed to showcase user
              experience, visual architecture, and technical capabilities.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#101D32]">
              2. No Live Commercial Transactions
            </h2>
            <p>
              The Solutions Catalog and Scope Cart demonstrate e-commerce/scoping architecture.
              No live payment processing, binding quotes, or commercial contracts are executed
              through this demonstration environment.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
