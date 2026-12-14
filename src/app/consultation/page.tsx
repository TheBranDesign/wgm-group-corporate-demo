"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, ArrowLeft, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { enterpriseEase } from "@/components/motion/MotionPrimitives";

const steps = [
  "Personal Details",
  "Company Information",
  "Project Requirements",
  "Review & Submit",
];

const disciplines = [
  "Civil & Infrastructure Engineering",
  "Urban & Land Planning",
  "Environmental & Water Stewardship",
  "Architectural & Landscape Design",
  "GIS, Surveying & Spatial Intelligence",
  "Strategic Capital Advisory",
];

export default function ConsultationPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState({
    fullName: "",
    email: "",
    role: "",
    company: "",
    sector: "Municipal / Public Sector",
    timeline: "3–6 Months",
    selectedDisciplines: ["Civil & Infrastructure Engineering"],
    objectives: "",
  });

  const toggleDiscipline = (d: string) => {
    setData((prev) => ({
      ...prev,
      selectedDisciplines: prev.selectedDisciplines.includes(d)
        ? prev.selectedDisciplines.filter((x) => x !== d)
        : [...prev.selectedDisciplines, d],
    }));
  };

  const nextStep = () => {
    setError("");
    if (step === 0) {
      if (!data.fullName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        setError("Please enter your full name and a valid business email.");
        return;
      }
    }
    if (step === 1) {
      if (!data.company.trim()) {
        setError("Please enter your company or organization name.");
        return;
      }
    }
    if (step === 2) {
      if (data.selectedDisciplines.length === 0 || data.objectives.trim().length < 10) {
        setError("Select at least one discipline and briefly describe your objectives.");
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  return (
    <>
      <PageHeader
        eyebrow="Executive Consultation"
        title="Request a Structured Consultation."
        description="Complete our four-step scoping flow to align disciplines, timeline, and objectives."
        breadcrumbs={[{ label: "Consultation" }]}
      />

      <section className="py-16 sm:py-24 bg-[#F4F6F8]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="bg-white rounded-2xl border border-[#E1E6ED] shadow-lg p-7 sm:p-10">
            {/* Progress Header */}
            {!submitted && (
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs font-semibold text-[#657386] mb-3">
                  <span>
                    Step {step + 1} of {steps.length}:{" "}
                    <strong className="text-[#101D32]">{steps[step]}</strong>
                  </span>
                  <span>{Math.round(((step + 1) / steps.length) * 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#F4F6F8] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#3979C9]"
                    initial={false}
                    animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: enterpriseEase }}
                  />
                </div>
              </div>
            )}

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-[#101D32]">
                  Consultation Brief Logged (Demo)
                </h2>
                <p className="text-sm text-[#657386] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-[#101D32]">{data.fullName}</span>.
                  Your demonstration consultation request for{" "}
                  <span className="font-semibold text-[#101D32]">{data.company}</span> has been
                  validated. No external transmission occurred.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setStep(0);
                  }}
                  className="px-5 py-2.5 rounded-md bg-[#101D32] text-white text-sm font-semibold hover:bg-[#172A43]"
                >
                  Start New Consultation Demo
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25, ease: enterpriseEase }}
                  className="space-y-5"
                >
                  {step === 0 && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={data.fullName}
                          onChange={(e) => setData({ ...data, fullName: e.target.value })}
                          placeholder="Alex Morgan"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => setData({ ...data, email: e.target.value })}
                          placeholder="alex@organization.com"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Title / Role
                        </label>
                        <input
                          type="text"
                          value={data.role}
                          onChange={(e) => setData({ ...data, role: e.target.value })}
                          placeholder="Director of Capital Projects"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                        />
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Company / Agency Name *
                        </label>
                        <input
                          type="text"
                          value={data.company}
                          onChange={(e) => setData({ ...data, company: e.target.value })}
                          placeholder="Organization Name"
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Primary Sector
                        </label>
                        <select
                          value={data.sector}
                          onChange={(e) => setData({ ...data, sector: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm bg-white focus:outline-none focus:border-[#3979C9]"
                        >
                          <option>Municipal / Public Sector</option>
                          <option>Commercial & Mixed-Use Development</option>
                          <option>Corporate Campus & Enterprise</option>
                          <option>Transportation & Utilities</option>
                          <option>Environmental & Natural Resources</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Target Timeline
                        </label>
                        <select
                          value={data.timeline}
                          onChange={(e) => setData({ ...data, timeline: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm bg-white focus:outline-none focus:border-[#3979C9]"
                        >
                          <option>Immediate (1–3 Months)</option>
                          <option>3–6 Months</option>
                          <option>6–12 Months</option>
                          <option>Long-Range Planning (12+ Months)</option>
                        </select>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-2">
                          Required Disciplines *
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {disciplines.map((d) => {
                            const active = data.selectedDisciplines.includes(d);
                            return (
                              <button
                                key={d}
                                type="button"
                                onClick={() => toggleDiscipline(d)}
                                className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                                  active
                                    ? "bg-[#101D32] text-white border-[#101D32]"
                                    : "bg-[#F4F6F8] text-[#182438] border-[#E1E6ED] hover:border-[#3979C9]"
                                }`}
                              >
                                {d}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                          Project Objectives & Scope *
                        </label>
                        <textarea
                          rows={4}
                          value={data.objectives}
                          onChange={(e) => setData({ ...data, objectives: e.target.value })}
                          placeholder="Describe your site, infrastructure goals, or advisory needs..."
                          className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                        />
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <div className="p-3.5 rounded-lg bg-[#F4F6F8] border border-[#E1E6ED] flex items-start gap-2.5 text-xs text-[#657386]">
                        <ShieldAlert className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                        <span>
                          Frontend demonstration review. Submitting logs a local confirmation
                          without sending external emails.
                        </span>
                      </div>
                      <div className="p-5 rounded-xl bg-[#F4F6F8] border border-[#E1E6ED] space-y-2.5 text-sm">
                        <div>
                          <span className="text-[#657386]">Contact:</span>{" "}
                          <strong className="text-[#101D32]">{data.fullName}</strong> ({data.email})
                        </div>
                        <div>
                          <span className="text-[#657386]">Organization:</span>{" "}
                          <strong className="text-[#101D32]">{data.company}</strong> · {data.sector}
                        </div>
                        <div>
                          <span className="text-[#657386]">Timeline:</span>{" "}
                          <strong className="text-[#101D32]">{data.timeline}</strong>
                        </div>
                        <div>
                          <span className="text-[#657386]">Disciplines:</span>{" "}
                          <strong className="text-[#101D32]">
                            {data.selectedDisciplines.join(", ")}
                          </strong>
                        </div>
                        <div>
                          <span className="text-[#657386]">Objectives:</span>{" "}
                          <p className="text-[#182438] mt-1">{data.objectives}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {error && <p className="text-xs text-rose-600">{error}</p>}

                  <div className="pt-4 flex items-center justify-between border-t border-[#E1E6ED]">
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setStep((s) => Math.max(0, s - 1));
                      }}
                      disabled={step === 0}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#E1E6ED] text-sm font-medium text-[#101D32] disabled:opacity-40 hover:bg-[#F4F6F8]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={nextStep}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-semibold text-white transition-colors"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSubmitted(true)}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#101D32] hover:bg-[#172A43] text-sm font-semibold text-white transition-colors"
                      >
                        <span>Submit Consultation (Demo)</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
