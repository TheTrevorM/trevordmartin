import { siteConfig } from "@/data/site-config";
import { certifications, experience } from "@/data/resume";
import Reveal from "./Reveal";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "./icons";

function earliestYear(){
  const years = experience
    .map((e) => parseInt(e.start.slice(-4), 10))
    .filter((y) => !Number.isNaN(y));
  return years.length ? Math.min(...years) : undefined;
}

export default function Hero() {
  const certLine = certifications.map((c) => c.name).join(" · ");
  const inItSince = earliestYear();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase mb-5">
            {siteConfig.role} · {siteConfig.focus}
          </p>

          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-tight text-text leading-[1.05]">
            {siteConfig.name}
          </h1>

          <p className="mt-6 max-w-lg text-lg text-text-muted leading-relaxed">
            {siteConfig.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.resumeFile}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-[#1a1204] hover:brightness-110 transition-all"
            >
              <DownloadIcon className="h-4 w-4" />
              View résumé
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border-strong px-5 py-2.5 text-sm font-medium text-text hover:border-accent-2 hover:text-accent-2 transition-colors"
            >
              Get in touch
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <div className="flex items-center gap-3 ml-1">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="text-text-muted hover:text-accent-2 transition-colors"
              >
                <LinkedinIcon />
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="text-text-muted hover:text-accent-2 transition-colors"
              >
                <GithubIcon />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="text-text-muted hover:text-accent-2 transition-colors"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl border border-border bg-bg-panel overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-[11px] tracking-[0.15em] text-text-faint uppercase">
                Access Session
              </span>
              <span className="font-mono text-[11px] text-ok flex items-center gap-1.5">
                <span className="status-dot" />
                ACTIVE
              </span>
            </div>

            <dl className="divide-y divide-border font-mono text-[13px]">
              <Row label="Identity" value={siteConfig.name} />
              <Row label="Role" value={siteConfig.role} />
              <Row label="Location" value={siteConfig.location} />
              <Row label="Certifications" value={certLine} wrap />
              {inItSince ? <Row label="In IT since" value={String(inItSince)} /> : null}
              <Row
                label="Contact"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  href,
  wrap = false,
}: {
  label: string;
  value: string;
  href?: string;
  wrap?: boolean;
}) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3 px-4 py-3">
      <dt className="text-text-faint uppercase tracking-wide text-[11px] pt-0.5">{label}</dt>
      <dd className={`text-text ${wrap ? "" : "truncate"}`}>
        {href ? (
          <a href={href} className="hover:text-accent-2 transition-colors">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
