import { projects } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-bg-panel/40">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <Reveal>
          <SectionHeading eyebrow="Applied Work" title="Projects" />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 70}>
              <div className="h-full flex flex-col rounded-xl border border-border bg-bg-panel p-5 hover:border-accent-2/50 transition-colors">
                <span className="font-mono text-[11px] text-text-faint">{project.date}</span>
                <h3 className="font-display text-lg text-text font-medium mt-2">
                  {project.title}
                </h3>
                <p className="text-text-muted text-[14px] leading-relaxed mt-2 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border-strong px-2 py-0.5 font-mono text-[11px] text-accent-2"
                    >
                      {tag}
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
