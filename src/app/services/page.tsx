import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Services & Disciplines",
  description:
    "Explore WGM Group's illustrative multidisciplinary engineering, urban planning, environmental, architectural, GIS, and strategic advisory services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & Expertise"
        title="Integrated Disciplines for Complex Initiatives."
        description="Explore our illustrative service architecture spanning civil engineering, urban planning, environmental stewardship, spatial intelligence, and strategic capital advisory."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="py-20 sm:py-24 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {servicesData.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col rounded-2xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-52 bg-[#101D32] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#0B1425]/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white">
                    {service.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#657386] mt-2.5 leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {service.deliverables.slice(0, 3).map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 text-xs text-[#182438]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3979C9] shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E1E6ED] flex items-center justify-between text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                    <span>View Service Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-[#101D32] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="font-heading text-2xl font-bold">
                Need a Multi-Disciplinary Team?
              </h3>
              <p className="text-sm text-white/75 mt-2">
                Combine engineering, planning, and spatial advisory under a single coordinated
                consultation request.
              </p>
            </div>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-semibold text-white transition-colors shrink-0"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
