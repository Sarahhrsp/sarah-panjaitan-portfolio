"use client";

import { Section } from "./ui/Section";
import { StaggerGroup, staggerItem } from "./ui/FadeIn";
import { skillGroups } from "@/lib/data";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I bring to a product org."
      description="Four areas I lean on to take AI initiatives from idea to a metric the business believes."
    >
      <StaggerGroup className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <motion.div
            key={group.id}
            variants={staggerItem}
            className="rounded-2xl border border-slate-200 bg-white p-8"
          >
            <h3 className="text-lg font-semibold text-ink">{group.title}</h3>
            <p className="mt-1.5 text-sm text-slate-500">{group.description}</p>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {group.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-accent-500" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
