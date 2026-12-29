import { Calendar, GraduationCap, Landmark } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-navy-900 py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          description="Combining computer science fundamentals with applied machine learning and cloud AI training."
          tone="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {EDUCATION_ITEMS.map((item) => {
            const Icon =
              item.icon === "graduation" ? GraduationCap : Landmark;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-850/80 p-6 shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-500/15 text-cobalt-400">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cobalt-400" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                    {item.institution}
                  </h3>
                  {item.program ? (
                    <p className="mt-1.5 text-sm font-medium text-cobalt-400">
                      {item.program}
                    </p>
                  ) : null}
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-slate-300 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt-400"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
