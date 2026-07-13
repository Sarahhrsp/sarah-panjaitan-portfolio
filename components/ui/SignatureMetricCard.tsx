"use client";

import { motion } from "framer-motion";
import { TrendingDown, ShieldCheck } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

/**
 * The portfolio's signature visual: a fintech-risk-dashboard style card
 * showing a real product metric (fraud loss trending down as an AI model
 * ships) with a hand-drawn-in line chart. Stands in for the generic
 * gradient-blob hero graphic, and ties directly to the AI + fintech PM
 * positioning.
 */
export function SignatureMetricCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: -1.5 }}
      animate={{ opacity: 1, y: 0, rotate: -1.5 }}
      transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: 0, y: -4 }}
      className="relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-card-hover backdrop-blur-sm"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
            Fraud loss rate
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <AnimatedCounter
              value="-34%"
              className="text-3xl font-semibold tracking-tight text-ink"
            />
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingDown className="h-3.5 w-3.5" />
              since launch
            </span>
          </div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-50 text-accent-600">
          <ShieldCheck className="h-4.5 w-4.5" />
        </div>
      </div>

      <div className="relative mt-5 h-24 w-full">
        <svg viewBox="0 0 300 100" fill="none" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2F6FEE" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2F6FEE" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* gridlines */}
          {[20, 45, 70, 95].map((y) => (
            <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#EEF0F3" strokeWidth="1" />
          ))}

          {/* area fill */}
          <motion.path
            d="M0,55 C40,60 60,70 90,62 C130,52 150,30 190,34 C230,38 250,20 300,12 L300,100 L0,100 Z"
            fill="url(#chartFill)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 1.1 }}
          />

          {/* line */}
          <motion.path
            d="M0,55 C40,60 60,70 90,62 C130,52 150,30 190,34 C230,38 250,20 300,12"
            stroke="#2F6FEE"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={1}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.7, ease: [0.65, 0, 0.35, 1] }}
          />

          {/* endpoint marker */}
          <motion.circle
            cx="300"
            cy="12"
            r="4.5"
            fill="#2F6FEE"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 2.1 }}
          />
          <motion.circle
            cx="300"
            cy="12"
            r="9"
            fill="#2F6FEE"
            fillOpacity="0.18"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 2.1 }}
          />
        </svg>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
        <span>Q1</span>
        <span>Q2</span>
        <span>Q3</span>
        <span className="font-medium text-accent-600">Model live</span>
      </div>
    </motion.div>
  );
}
