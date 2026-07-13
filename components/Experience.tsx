import { Section } from "./ui/Section";
import { FadeIn } from "./ui/FadeIn";
import { Badge } from "./ui/Badge";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Seven years shipping AI where mistakes are expensive."
      description="A reverse-chronological look at where I've built product — from consulting to enterprise fintech to consumer risk."
    >
      <div className="relative">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-2rem)] w-px bg-slate-200 sm:block" />

        <div className="space-y-14">
          {experience.map((entry, i) => (
            <FadeIn key={entry.id} delay={i * 0.05} className="relative sm:pl-12">
              <span className="absolute left-0 top-2 hidden h-3.5 w-3.5 rounded-full border-2 border-white bg-accent-500 ring-4 ring-paper sm:block" />

              <div className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
                <div className="text-sm font-medium text-slate-400">
                  {entry.start} — {entry.end}
                  <p className="mt-1 text-xs text-slate-400">{entry.location}</p>
                </div>

                <div>
                  <h3 className="text-display-sm text-ink">
                    {entry.role}
                    <span className="text-slate-400"> · {entry.company}</span>
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {entry.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent-400" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}
