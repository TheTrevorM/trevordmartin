import { education } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal>
        <SectionHeading eyebrow="Background" title="Education" />
      </Reveal>

      <div className="space-y-5">
        {education.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 70}>
            <div className="rounded-xl border border-border bg-bg-panel p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl text-text font-medium">{edu.degree}</h3>
                <span className="font-mono text-xs text-text-faint whitespace-nowrap">
                  {edu.start} – {edu.end}
                </span>
              </div>
              <p className="text-text-muted mt-1">
                {edu.school} · {edu.location}
              </p>

              {edu.coursework.length ? (
                <div className="flex flex-wrap gap-2 mt-4">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-border-strong px-2.5 py-1 text-[13px] text-text-muted"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
