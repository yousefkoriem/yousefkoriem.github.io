"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { SITE_META } from "@/data/portfolio";
import { BlogIcon } from "@/components/icons/BrandIcons";
import { SectionHeading } from "@/components/SectionHeading";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-50 py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          description="Interested in collaborating on a machine learning project, internship, or research idea? Reach out directly."
          tone="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-8">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
                Email
              </h3>
              <p className="mt-2 break-all text-base font-medium text-slate-700 sm:text-lg">
                {SITE_META.email}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <a
                id="contact-email-link"
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
              >
                Send Email
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                id="contact-copy-email"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500" />
                    Copy Address
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            id="contact-blog-link"
            href={SITE_META.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt-600/30 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 sm:p-8"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600">
                <BlogIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
                Blog
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                Read my technical articles, study notes, and thoughts on AI and software engineering.
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-semibold text-cobalt-600">
              <span className="truncate">yousef-koriem.blogspot.com</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
