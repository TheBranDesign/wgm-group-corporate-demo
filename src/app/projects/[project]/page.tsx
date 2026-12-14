import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project: slug } = await params;
  const item = projectsData.find((p) => p.slug === slug);
  if (!item) return { title: "Project Not Found" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.locationLabel}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="relative aspect-[16/8] rounded-2xl overflow-hidden border border-[#E1E6ED] shadow-xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="p-7 rounded-2xl bg-[#F4F6F8] border border-[#E1E6ED]">
                <h2 className="font-heading text-xl font-bold text-[#101D32] mb-3">
                  01. The Challenge
                </h2>
                <p className="text-base text-[#182438] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-white border border-[#E1E6ED]">
                <h2 className="font-heading text-xl font-bold text-[#101D32] mb-3">
                  02. Integrated Approach
                </h2>
                <p className="text-base text-[#657386] leading-relaxed">
                  {project.approach}
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#101D32] text-white">
                <h2 className="font-heading text-xl font-bold mb-4">
                  03. Illustrative Outcomes
                </h2>
                <ul className="space-y-3">
                  {project.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#5B96E0] shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-2xl bg-[#F4F6F8] border border-[#E1E6ED] space-y-4">
                <h3 className="font-heading text-lg font-bold text-[#101D32]">
                  Project Profile
                </h3>
                <div className="text-sm space-y-3">
                  <div>
                    <div className="text-xs text-[#657386]">Classification</div>
                    <div className="font-semibold text-[#101D32]">{project.category}</div>
                  </div>
                  <div>
                    <div className="text-xs text-[#657386]">Scope Context</div>
                    <div className="font-semibold text-[#101D32]">
                      {project.locationLabel}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#657386]">Phase</div>
                    <div className="font-semibold text-[#101D32]">
                      {project.timeframeLabel}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#657386] mb-1.5">Disciplines</div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.disciplines.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-1 rounded bg-white border border-[#E1E6ED] text-xs text-[#182438]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <Link
                  href="/consultation"
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-semibold text-white transition-colors"
                >
                  <span>Scope a Similar Initiative</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
