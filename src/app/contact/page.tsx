"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, Clock, ShieldAlert, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { siteConfig } from "@/data/site";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    businessEmail: "",
    company: "",
    phone: "",
    inquiryType: "Engineering & Infrastructure",
    projectDescription: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail))
      next.businessEmail = "Enter a valid business email.";
    if (!form.company.trim()) next.company = "Company or organization is required.";
    if (form.projectDescription.trim().length < 15)
      next.projectDescription = "Please provide at least 15 characters describing your inquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact WGM Group"
        title="Start a Conversation With Our Team."
        description="Reach out for project inquiries, multidisciplinary scoping, or demonstration feedback."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-20 bg-[#F4F6F8]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#101D32] text-white space-y-5">
              <h2 className="font-heading text-2xl font-bold">
                Demonstration Contact Desk
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                {siteConfig.contact.notice}
              </p>

              <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#5B96E0] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-white/55">Demo Inquiries</div>
                    <div className="font-medium">{siteConfig.contact.demoEmail}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#5B96E0] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-white/55">Standard Hours</div>
                    <div className="font-medium">{siteConfig.contact.demoHours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#E1E6ED] space-y-4">
              <h3 className="font-heading text-lg font-bold text-[#101D32]">
                Need a Structured Scope Review?
              </h3>
              <p className="text-sm text-[#657386]">
                Use our multi-step consultation workflow to specify project requirements,
                timeline, and disciplines.
              </p>
              <Link
                href="/consultation"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#3979C9] hover:text-[#101D32]"
              >
                <span>Open Consultation Flow</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-2xl bg-white border border-[#E1E6ED] shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-[#101D32]">
                    Demonstration Inquiry Recorded
                  </h2>
                  <p className="text-sm text-[#657386] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#101D32]">{form.fullName}</span>.
                    This contact form is a frontend demonstration—no email has been transmitted to
                    external servers.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        fullName: "",
                        businessEmail: "",
                        company: "",
                        phone: "",
                        inquiryType: "Engineering & Infrastructure",
                        projectDescription: "",
                      });
                    }}
                    className="px-5 py-2.5 rounded-md bg-[#101D32] text-white text-sm font-semibold hover:bg-[#172A43]"
                  >
                    Submit Another Demo Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="p-3.5 rounded-lg bg-[#F4F6F8] border border-[#E1E6ED] flex items-start gap-2.5 text-xs text-[#657386]">
                    <ShieldAlert className="w-4 h-4 text-[#3979C9] shrink-0 mt-0.5" />
                    <span>
                      Frontend Demonstration Notice: Validation and confirmation states are active.
                      Backend email delivery is configured upon production handoff.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Jordan Taylor"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="businessEmail" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="businessEmail"
                        type="email"
                        value={form.businessEmail}
                        onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                        placeholder="jordan@organization.com"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                      />
                      {errors.businessEmail && (
                        <p className="text-xs text-rose-600 mt-1">{errors.businessEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                        Company / Organization *
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Organization Name"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                      />
                      {errors.company && (
                        <p className="text-xs text-rose-600 mt-1">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                        Phone (Optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 000-0000"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiryType" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                      Inquiry Type
                    </label>
                    <select
                      id="inquiryType"
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm bg-white focus:outline-none focus:border-[#3979C9]"
                    >
                      <option>Engineering & Infrastructure</option>
                      <option>Urban & Land Planning</option>
                      <option>Environmental & Water</option>
                      <option>GIS & Spatial Intelligence</option>
                      <option>Strategic Capital Advisory</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="projectDescription" className="block text-xs font-semibold uppercase tracking-wider text-[#101D32] mb-1.5">
                      Project Description *
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={4}
                      value={form.projectDescription}
                      onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                      placeholder="Outline your objectives, site context, or timeline..."
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#E1E6ED] text-sm focus:outline-none focus:border-[#3979C9]"
                    />
                    {errors.projectDescription && (
                      <p className="text-xs text-rose-600 mt-1">{errors.projectDescription}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-[#3979C9] hover:bg-[#2F68B0] text-sm font-semibold text-white transition-colors"
                  >
                    <span>Send Inquiry (Demo)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
