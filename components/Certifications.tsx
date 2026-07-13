"use client";

import { Section } from "./ui/Section";
import { StaggerGroup, staggerItem } from "./ui/FadeIn";
import { certifications } from "@/lib/data";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Continued learning.">
      <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert) => (
          <motion.div
            key={cert.id}
            variants={staggerItem}
            className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
          >
            <Award className="h-5 w-5 text-accent-500" />
            <h3 className="mt-3 text-sm font-semibold leading-snug text-ink">
              {cert.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {cert.issuer}
              {cert.year ? ` · ${cert.year}` : ""}
            </p>
          </motion.div>
        ))}
      </StaggerGroup>
    </Section>
  );
}
