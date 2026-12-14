import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { servicesData } from "@/data/services";
import { capabilitiesData } from "@/data/capabilities";

export function generateStaticParams() {
  return servicesData.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const item = servicesData.find((s) => s.slug === slug);
  if (!item) return { title: "Service Not Found" };
  return {
    title: item.title,
    description: item.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedCap = capabilitiesData.find(
    (c) => c.slug === service.relatedCapabilitySlug
  );
  const otherServices = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={service.category}
        title={service.title}
        description={service.shortDescription}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E1E6ED] shadow-lg">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101D32]">
                Discipline Overview
              </h2>
              <p className="text-base text-[#657386] leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-[#101D32]">
                Delivery Methodology
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.methodology.map((m) => (
                  <div
                    key={m.step}
                    className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED]"
                  >
                    <div className="text-xs font-bold text-[#3979C9] mb-1.5">{m.step}</div>
                    <p className="text-sm text-[#182438] leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#F4F6F8] border border-[#E1E6ED] space-y-5">
              <h3 className="font-heading text-xl font-bold text-[#101D32]">
                Key Deliverables
              </h3>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#182438]">
                    <CheckCircle2 className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-[#E1E6ED] space-y-3">
                <Link
                  href="/consultation"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-semibold text-white transition-colors"
                >
                  <span>Request Scope Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-md border border-[#101D32]/20 hover:bg-white text-sm font-semibold text-[#101D32] transition-colors"
                >
                  Ask a Technical Question
                </Link>
              </div>
            </div>

            {relatedCap && (
              <div className="p-7 rounded-2xl bg-[#101D32] text-white space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5B96E0]">
                  <Layers className="w-4 h-4" />
                  <span>Connected Capability</span>
                </div>
                <h4 className="font-heading text-lg font-bold">{relatedCap.title}</h4>
                <p className="text-sm text-white/75 leading-relaxed">
                  {relatedCap.description}
                </p>
                <Link
                  href={`/capabilities#${relatedCap.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B96E0] hover:text-white"
                >
                  <span>Explore Capability</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F8] border-t border-[#E1E6ED]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h3 className="font-heading text-2xl font-bold text-[#101D32] mb-8">
            Related Disciplines
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="p-6 rounded-xl bg-white border border-[#E1E6ED] hover:border-[#3979C9] transition-all group"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#3979C9]">
                  {s.category}
                </div>
                <div className="font-heading text-lg font-bold text-[#101D32] mt-1 group-hover:text-[#3979C9]">
                  {s.title}
                </div>
                <p className="text-sm text-[#657386] mt-2 line-clamp-2">
                  {s.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
