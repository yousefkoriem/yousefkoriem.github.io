import { BarChart3, CheckCircle2, Cpu } from "lucide-react";
import { SERVICE_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-slate-50 py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What I Do"
          title="Services"
          description="Practical machine learning and data analysis focused on measurable outcomes."
          tone="light"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICE_ITEMS.map((service) => {
            const Icon = service.icon === "code" ? Cpu : BarChart3;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-8"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                  {service.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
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
