import { certifications } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <Reveal>
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Active industry certifications, treated here the way an access system would — as granted roles."
        />
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 50}>
            <div className="rounded-xl border border-border bg-bg-panel px-4 py-4">
              <p className="font-mono text-[10px] tracking-[0.15em] text-ok uppercase mb-1.5">
                Granted
              </p>
              <p className="font-display text-base text-text font-medium">{cert.name}</p>
              <p className="font-mono text-xs text-text-faint mt-0.5">{cert.issuer}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
