import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] bg-[#0B1425] text-white flex items-center justify-center relative overflow-hidden pt-24 pb-16">
      <div className="absolute inset-0 architectural-grid opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#3979C9]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-xl px-5 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 border border-white/15 text-xs font-semibold uppercase tracking-[0.2em] text-[#5B96E0]">
          <Compass className="w-4 h-4" />
          <span>404 · Route Not Found</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
          Page Outside Current Coordinates.
        </h1>

        <p className="text-base text-white/70 leading-relaxed">
          The requested page could not be located. Return to the enterprise homepage or explore
          our services and capabilities.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#3979C9] hover:bg-[#4989D9] text-sm font-semibold text-white transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/10 hover:bg-white/15 border border-white/20 text-sm font-semibold text-white transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
