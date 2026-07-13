import { Section } from "./ui/Section";
import { FadeIn } from "./ui/FadeIn";
import { Badge } from "./ui/Badge";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { featuredProjects } from "@/lib/data";

export function FeaturedProjects() {
  return (
    <Section
      id="work"
      eyebrow="Featured Work"
      title="Case studies from the field."
      description="Three initiatives that show how I take an AI product from ambiguous problem to measurable, defensible outcome."
    >
      <div className="space-y-8">
        {featuredProjects.map((project, i) => (
          <FadeIn key={project.id} delay={i * 0.05}>
            <article className="group grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 transition-shadow duration-300 hover:shadow-card-hover md:p-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.1em] text-accent-600">
                  <span>{project.category}</span>
                  <span className="text-slate-300">/</span>
                  <span className="text-slate-400">{project.year}</span>
                </div>

                <h3 className="mt-4 text-display-sm text-ink balance">
                  {project.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {project.summary}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <AnimatedCounter
                        value={m.value}
                        className="block text-xl font-semibold tracking-tight text-ink md:text-2xl"
                      />
                      <p className="mt-1 text-xs leading-snug text-slate-500">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} tone="accent">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid content-start gap-6 rounded-2xl bg-paper-soft p-6 md:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.approach}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-400">
                    Outcome
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.outcome}
                  </p>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
