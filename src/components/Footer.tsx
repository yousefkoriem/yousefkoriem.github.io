import { ArrowUp } from "lucide-react";
import { SITE_META, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "@/components/icons/BrandIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-navy-950 py-10 text-slate-300"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-sm sm:text-left">
          Copyright &copy; {currentYear}{" "}
          <span className="font-semibold text-white">{SITE_META.name}</span>.
          All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              id={`footer-social-${social.icon}`}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
            >
              <SocialIcon name={social.icon} className="h-4 w-4" />
            </a>
          ))}

          <a
            id="footer-back-to-top"
            href="#top"
            aria-label="Back to top"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-600/20 text-cobalt-400 transition-colors hover:bg-cobalt-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
