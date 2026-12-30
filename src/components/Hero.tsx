import Image from "next/image";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { SITE_META, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "@/components/icons/BrandIcons";

export function Hero() {
  const heroSocials = SOCIAL_LINKS.filter((item) => item.icon !== "blog");

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 pt-28 pb-20 text-white sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-cobalt-600/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-sky-500/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cobalt-400 sm:text-sm">
            Hello, I&apos;m {SITE_META.name}
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {SITE_META.role}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-relaxed">
            {SITE_META.tagline}
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              id="hero-projects-cta"
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cobalt-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 sm:text-base"
            >
              See Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              id="hero-contact-cta"
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 sm:text-base"
            >
              Contact Me
              <ArrowDownRight className="h-4 w-4 text-cobalt-400" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            {heroSocials.map((social) => (
              <a
                key={social.name}
                id={`hero-social-${social.icon}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (${social.handle})`}
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-300 transition-all duration-200 hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
              >
                <SocialIcon name={social.icon} className="h-4 w-4 text-cobalt-400" />
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md rounded-2xl border border-white/10 bg-navy-900/90 p-6 shadow-2xl shadow-black/40 sm:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-36 w-36 items-center justify-center rounded-2xl bg-navy-950/90 p-5 ring-1 ring-white/10 sm:h-44 sm:w-44">
                <Image
                  src={SITE_META.logo}
                  alt="Yousef Koriem Blue Fox Emblem"
                  width={150}
                  height={150}
                  className="h-full w-full object-contain drop-shadow-md"
                  priority
                />
              </div>

              <div className="mt-6">
                <p className="text-lg font-bold tracking-tight text-white">
                  {SITE_META.name}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cobalt-400" />
                  FCAI Undergraduate · Egypt
                </p>
              </div>
            </div>

            <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 text-left">
              <div className="rounded-xl bg-white/[0.03] p-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-100">
                  ML &amp; AI Systems
                </dd>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Leadership
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-100">
                  Head of AI · IEEE BSU
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
