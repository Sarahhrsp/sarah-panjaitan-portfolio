import { Section } from "./ui/Section";
import { FadeIn } from "./ui/FadeIn";
import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background.">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((entry, i) => (
          <FadeIn
            key={entry.id}
            delay={i * 0.05}
            className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-8"
          >
            <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent-50 text-accent-600">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              {(entry.start || entry.end) && (
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-slate-400">
                  {entry.start} — {entry.end}
                </p>
              )}
              <h3 className="mt-1.5 text-lg font-semibold leading-snug text-ink">
                {entry.school}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent-600">{entry.degree}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{entry.detail}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
