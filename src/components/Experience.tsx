import { experience } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function isPlaceholder(role: string) {
  return role.startsWith("[Add");
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="Work History" title="Experience" />
      </Reveal>

      <div className="relative">
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px bg-border"
          aria-hidden="true"
        />

        <ol className="space-y-12">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${i}`} delay={i * 80}>
              <li className="relative pl-9">
                <span
                  className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl sm:text-2xl text-text font-medium">
                    {job.role}{" "}
                    <span className="text-text-muted font-normal">— {job.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-text-faint whitespace-nowrap">
                    {job.start} – {job.end}
                  </span>
                </div>

                <p className="font-mono text-xs text-text-faint mt-1">{job.location}</p>

                {isPlaceholder(job.role) ? (
                  <span className="inline-block mt-3 rounded border border-accent/40 bg-[var(--accent-soft)] px-2 py-1 font-mono text-[11px] text-accent">
                    Placeholder — edit src/data/resume.ts
                  </span>
                ) : null}

                <ul className="mt-4 space-y-2">
                  {job.bullets.map((bullet, bi) => (
                    <li
                      key={bi}
                      className="flex gap-3 text-text-muted leading-relaxed text-[15px]"
                    >
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-border-strong" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
