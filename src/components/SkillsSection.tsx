import { Layers, Users } from "lucide-react";
import { HARD_SKILL_GROUPS, SOFT_SKILLS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-navy-900 py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills"
          description="Core libraries, frameworks, and collaborative habits I use to take AI ideas from notebook to product."
          tone="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="rounded-2xl border border-white/10 bg-navy-850/80 p-6 shadow-lg shadow-black/20 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-500/15 text-cobalt-400">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  Hard Skills
                </h3>
                <p className="text-sm text-slate-400">
                  Python data stack, LLM tooling, and web frameworks
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-6 border-t border-white/10 pt-6">
              {HARD_SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {group.label}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-white/10 bg-navy-900 px-3.5 py-2 text-sm font-medium text-slate-100 transition-colors hover:border-cobalt-400/50 hover:text-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-navy-850/80 p-6 shadow-lg shadow-black/20 sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-500/15 text-cobalt-400">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  Soft Skills
                </h3>
                <p className="text-sm text-slate-400">
                  How I collaborate and deliver
                </p>
              </div>
            </div>

            <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
              {SOFT_SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-navy-900/90 px-4 py-3.5 text-sm font-medium text-slate-100 sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-cobalt-400"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
