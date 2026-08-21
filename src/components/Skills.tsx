import { skills } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border bg-bg-panel/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Toolset" title="Skills" />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {skills.map((group, i) => (
            <Reveal key={group.label} delay={i * 60}>
              <div className="h-full rounded-xl border border-border bg-bg-panel p-5">
                <h3 className="font-mono text-xs tracking-[0.15em] text-text-faint uppercase mb-4">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border-strong px-2.5 py-1 text-[13px] text-text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
