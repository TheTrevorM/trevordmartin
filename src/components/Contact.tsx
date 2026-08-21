import { siteConfig } from "@/data/site-config";
import Reveal from "./Reveal";
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-bg-panel/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-3">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-text tracking-tight max-w-lg">
            Let&rsquo;s talk about your team&rsquo;s infrastructure.
          </h2>
          <p className="mt-4 max-w-md text-text-muted leading-relaxed">
            Open to systems administration and cybersecurity roles. The
            fastest way to reach me is email.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-[#1a1204] hover:brightness-110 transition-all"
            >
              <MailIcon className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-2.5 text-sm font-medium text-text hover:border-accent-2 hover:text-accent-2 transition-colors"
            >
              <PhoneIcon className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm text-text-muted">
            <span className="flex items-center gap-2">
              <PinIcon className="h-4 w-4" />
              {siteConfig.location}
            </span>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 hover:text-accent-2 transition-colors"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 hover:text-accent-2 transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRightIcon className="h-3 w-3" />
            </a>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-6 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-text-faint">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}
          </span>
          <span>{siteConfig.domain}</span>
        </div>
      </div>
    </section>
  );
}
