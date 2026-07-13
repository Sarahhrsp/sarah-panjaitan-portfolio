"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";
import { SignatureMetricCard } from "./ui/SignatureMetricCard";
import { AnimatedCounter } from "./ui/AnimatedCounter";
import { heroMetrics, siteConfig } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-40 md:pt-48 md:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] noise-grid" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent-100/60 blur-3xl" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium tracking-tight text-slate-600 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
            {siteConfig.role} · {siteConfig.focus}
          </motion.span>

          <motion.h1 variants={item} className="text-display-xl text-ink balance">
            AI products people
            <br />
            <span className="text-accent-500">trust with their money.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500 balance"
          >
            {siteConfig.description} I turn ambiguous, high-stakes AI initiatives
            into products that ship, scale, and hold up under regulatory scrutiny.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#work">
              View featured work
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={siteConfig.resumeHref} variant="secondary" target="_blank">
              <FileDown className="h-4 w-4" />
              Download resume
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200 pt-8"
          >
            {heroMetrics.map((m) => (
              <div key={m.label}>
                <AnimatedCounter
                  value={m.value}
                  className="block text-2xl font-semibold tracking-tight text-ink md:text-3xl"
                />
                <p className="mt-1 text-xs leading-snug text-slate-500">{m.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative flex justify-center lg:justify-end">
          <SignatureMetricCard />
        </div>
      </Container>
    </section>
  );
}
