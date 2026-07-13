"use client";

import { Section } from "./ui/Section";
import { FadeIn, StaggerGroup, staggerItem } from "./ui/FadeIn";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { aboutStats } from "@/lib/data";
import { motion } from "framer-motion";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="I sit at the intersection of machine learning, product, and risk."
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr]">
        <FadeIn className="space-y-5 text-lg leading-relaxed text-slate-600">
          <p>
            I&apos;m an AI Product Manager who has spent the last seven years
            building products where getting it wrong isn&apos;t an option —
            fraud detection, credit underwriting, and payments risk. My work
            lives at the point where a model&apos;s prediction becomes
            someone&apos;s account being frozen, a loan being approved, or a
            transaction being blocked.
          </p>
          <p>
            That means my job is rarely &ldquo;ship the model.&rdquo; It&apos;s
            defining what &ldquo;good&rdquo; means for a system that will be
            wrong sometimes, building the guardrails and human-in-the-loop
            review that make that acceptable, and proving the business impact
            in numbers finance and compliance both believe.
          </p>
          <p>
            I&apos;ve led AI product initiatives from first prototype through
            regulatory sign-off, hired and grown product teams, and built the
            internal frameworks that let fast-moving fintech companies ship
            machine learning responsibly instead of slowly.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="flex flex-col justify-between gap-8">
          <div className="rounded-2xl border border-slate-200 bg-paper-soft p-8">
            <p className="text-sm font-medium uppercase tracking-[0.1em] text-slate-400">
              How I work
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <li>
                <span className="font-medium text-ink">Outcome first.</span>{" "}
                Every initiative starts with the metric it needs to move.
              </li>
              <li>
                <span className="font-medium text-ink">Risk-aware by default.</span>{" "}
                I bring compliance and legal in during design, not before launch.
              </li>
              <li>
                <span className="font-medium text-ink">Numbers over opinions.</span>{" "}
                Experimentation and monitoring are non-negotiable.
              </li>
            </ul>
          </div>

          <StaggerGroup className="grid grid-cols-2 gap-6">
            {aboutStats.map((stat) => (
              <motion.div key={stat.label} variants={staggerItem}>
                <AnimatedCounter
                  value={stat.value}
                  className="block text-3xl font-semibold tracking-tight text-ink"
                />
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </StaggerGroup>
        </FadeIn>
      </div>
    </Section>
  );
}
