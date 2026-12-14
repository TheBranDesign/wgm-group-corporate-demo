import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy notice for the WGM Group demonstration website concept.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="Privacy framework for this independent WGM Group demonstration website prepared by The Brand Design."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#657386] leading-relaxed">
          <div className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED] text-xs sm:text-sm text-[#182438]">
            <strong>Demonstration Notice:</strong> This website is an independent concept
            prepared by The Brand Design. Forms, newsletter inputs, and cart workflows operate
            locally in your browser for demonstration purposes and do not transmit personal data
            to external production servers.
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#101D32]">
              1. Demonstration Data Handling
            </h2>
            <p>
              Any information entered into the Contact, Consultation, Newsletter, or Demo
              Checkout forms is validated client-side and stored only transiently in memory or
              browser session storage (for the Solutions Cart).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#101D32]">
              2. Production Deployment Readiness
            </h2>
            <p>
              Upon client authorization and production handoff, this policy should be updated to
              reflect WGM Group&apos;s official legal entity details, CRM/analytics integrations,
              and applicable regional privacy regulations.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
