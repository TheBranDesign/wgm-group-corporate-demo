import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { insightsData } from "@/data/insights";

export function generateStaticParams() {
  return insightsData.map((a) => ({ article: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ article: string }>;
}): Promise<Metadata> {
  const { article: slug } = await params;
  const item = insightsData.find((a) => a.slug === slug);
  if (!item) return { title: "Article Not Found" };
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ article: string }>;
}) {
  const { article: slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = insightsData.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={`${article.category} · ${article.publishedLabel}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
      />

      <article className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E1E6ED] text-xs text-[#657386]">
            <span>By {article.authorRole}</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#101D32]">
              <Clock className="w-4 h-4 text-[#3979C9]" />
              {article.readingTime}
            </span>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#E1E6ED] shadow-lg">
            <Image src={article.image} alt={article.title} fill className="object-cover" />
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F6F8] border border-[#E1E6ED] space-y-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-[#3979C9]">
              Executive Takeaways
            </h2>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-[#182438]">
                  <CheckCircle2 className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-[#101D32]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#657386] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="pt-10 border-t border-[#E1E6ED]">
            <h3 className="font-heading text-xl font-bold text-[#101D32] mb-6">
              Related Briefings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/insights/${r.slug}`}
                  className="p-5 rounded-xl border border-[#E1E6ED] hover:border-[#3979C9] transition-all group"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#3979C9]">
                    {r.category}
                  </div>
                  <div className="font-heading text-base font-bold text-[#101D32] mt-1 group-hover:text-[#3979C9]">
                    {r.title}
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#101D32]">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
