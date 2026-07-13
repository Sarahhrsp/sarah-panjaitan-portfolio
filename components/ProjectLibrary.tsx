"use client";

import { Section } from "./ui/Section";
import { StaggerGroup, staggerItem } from "./ui/FadeIn";
import { Badge } from "./ui/Badge";
import { projectLibrary } from "@/lib/data";
import { motion } from "framer-motion";

export function ProjectLibrary() {
  return (
    <Section
      id="library"
      eyebrow="Project Library"
      title="Smaller initiatives, still shipped."
      description="Supporting work spanning governance, experimentation, and analytics — the unglamorous infrastructure that makes the featured work possible."
    >
      <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projectLibrary.map((project) => (
          <motion.div
            key={project.id}
            variants={staggerItem}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-card-hover"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold leading-snug text-ink">
                  {project.title}
                </h3>
                <span className="flex-none text-xs font-medium text-slate-400">
                  {project.year}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {project.description}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
