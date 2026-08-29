"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  FileCheck2,
  Layers3,
  Ruler,
  Target,
} from "lucide-react";

const points = [
  "Clear and organized project documentation",
  "Detailed quantity analysis",
  "Practical estimating support",
];

const capabilities = [
  {
    icon: Ruler,
    title: "Detailed Takeoffs",
    description: "Accurate quantities from project drawings.",
  },
  {
    icon: Layers3,
    title: "Scope Analysis",
    description: "Clear breakdowns across project trades.",
  },
  {
    icon: FileCheck2,
    title: "Bid-Ready Reports",
    description: "Organized information built for bidding.",
  },
  {
    icon: Target,
    title: "Accuracy Focused",
    description: "Every detail reviewed before delivery.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#F5C63B]/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] bg-[#071A2B] p-3 shadow-[0_30px_80px_rgba(7,26,43,0.15)] sm:rounded-[2.5rem]">
              <div className="relative aspect-[1.05] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0B2238] sm:rounded-[2rem]">
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />

                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#F5C63B]/15 blur-3xl" />

                <div className="absolute left-6 top-6 z-10 flex items-center gap-3 sm:left-8 sm:top-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5C63B]">
                    <FileCheck2
                      size={20}
                      strokeWidth={2.2}
                      className="text-[#071A2B]"
                    />
                  </div>

                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
                      ScopeVolt
                    </p>
                    <p className="text-xs font-semibold text-white">
                      Estimating Analysis
                    </p>
                  </div>
                </div>

                <div className="absolute inset-x-8 bottom-10 top-28 sm:inset-x-12 sm:bottom-14 sm:top-32">
                  <div className="absolute inset-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3 sm:p-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#F5C63B]" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                        <span className="h-2 w-2 rounded-full bg-white/20" />
                      </div>

                      <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-white/30">
                        Project Takeoff
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                      <div className="h-20 rounded-lg border border-white/10 bg-white/[0.04] sm:h-24" />
                      <div className="col-span-2 h-20 rounded-lg border border-[#F5C63B]/30 bg-[#F5C63B]/5 sm:h-24" />
                    </div>

                    <div className="mt-3 h-16 rounded-lg border border-white/10 bg-white/[0.03] sm:h-20" />

                    <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
                      <div className="h-24 rounded-lg border border-white/10 bg-white/[0.03] sm:h-28" />
                      <div className="h-24 rounded-lg border border-white/10 bg-white/[0.03] sm:h-28" />
                    </div>

                    <motion.div
                      animate={{ x: ["-10%", "110%"] }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute left-0 top-[42%] h-px w-1/3 bg-[#F5C63B] shadow-[0_0_15px_rgba(245,198,59,0.8)]"
                    />
                  </div>
                </div>

                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between border-t border-white/10 pt-4 sm:bottom-7 sm:left-8 sm:right-8">
                  <div>
                    <p className="text-[8px] uppercase tracking-[0.18em] text-white/30">
                      Project Status
                    </p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Ready for Review
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5C63B]/15">
                    <Check size={16} className="text-[#F5C63B]" />
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-3 w-52 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_20px_50px_rgba(7,26,43,0.12)] sm:-right-6 sm:w-60"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5C63B]/15 text-[#071A2B]">
                  <Check size={18} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Every detail
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-[#071A2B]">
                    Accounted for
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5C63B]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                About ScopeVolt
              </span>
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#071A2B] sm:text-5xl lg:text-6xl">
              Precision and clarity
              <br />
              <span className="text-[#F5C63B]">
                in every estimate.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-[16px] leading-7 text-slate-500">
              ScopeVolt turns construction drawings and project
              specifications into clear, actionable estimating
              information. We help contractors understand their scope,
              control costs, and bid with confidence.
            </p>

            <div className="mt-8 space-y-4">
              {points.map((point, index) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.15 + index * 0.1,
                    duration: 0.5,
                  }}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5C63B]/15">
                    <Check size={14} className="text-[#071A2B]" />
                  </span>

                  <span className="text-sm font-semibold text-[#071A2B]">
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-9">
              <Link href="/about">
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#071A2B] px-6 py-3.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#F5C63B] hover:text-[#071A2B]"
                >
                  More About Us

                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={15} />
                  </span>
                </motion.div>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.2 + index * 0.08,
                      duration: 0.5,
                    }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-slate-200 bg-white p-4 transition-shadow duration-300 hover:shadow-[0_15px_40px_rgba(7,26,43,0.08)]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5C63B]/15 text-[#071A2B]">
                      <Icon size={17} />
                    </div>

                    <p className="mt-4 text-sm font-extrabold text-[#071A2B]">
                      {item.title}
                    </p>

                    <p className="mt-1 text-[10px] leading-4 text-slate-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}