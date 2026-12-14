"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { projectsData, projectCategories } from "@/data/projects";

export default function ProjectsPage() {
  const [category, setCategory] = useState<string>("All");

  const filtered =
    category === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === category);

  return (
    <>
      <PageHeader
        eyebrow="Illustrative Portfolio"
        title="Case Study Concepts Across Infrastructure & Design."
        description="Explore demonstration case studies showcasing how WGM Group structures challenges, engineering approaches, and measurable outcomes."
        breadcrumbs={[{ label: "Projects" }]}
      />

      <section className="py-16 sm:py-20 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Project categories">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  category === cat
                    ? "bg-[#101D32] text-white shadow-md"
                    : "bg-white text-[#657386] border border-[#E1E6ED] hover:text-[#101D32]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col rounded-2xl bg-white border border-[#E1E6ED] overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-56 bg-[#101D32] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-[#0B1425]/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-white">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-medium text-[#657386] mb-1">
                      {project.locationLabel}
                    </div>
                    <h2 className="font-heading text-xl font-bold text-[#101D32] group-hover:text-[#3979C9] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#657386] mt-2.5 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E1E6ED] flex items-center justify-between text-sm font-semibold text-[#101D32] group-hover:text-[#3979C9]">
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
