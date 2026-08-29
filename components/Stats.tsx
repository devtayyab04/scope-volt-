"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  CheckCircle2,
  FileText,
  Target,
} from "lucide-react";

const highlights = [
  {
    icon: Target,
    value: "01",
    title: "Clear Scope",
    description:
      "Every project starts with a focused understanding of the required scope.",
  },
  {
    icon: FileText,
    value: "02",
    title: "Organized Data",
    description:
      "Project information is structured so important details are easier to review.",
  },
  {
    icon: BarChart3,
    value: "03",
    title: "Better Decisions",
    description:
      "Useful estimating information helps teams approach bids with confidence.",
  },
  {
    icon: CheckCircle2,
    value: "04",
    title: "Ready to Use",
    description:
      "The final information is prepared for practical project and bidding workflows.",
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#1769FF]/5 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.025]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#071A2B 1px, transparent 1px), linear-gradient(90deg, #071A2B 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF4444]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1769FF]">
                The ScopeVolt Difference
              </span>
            </div>

            <h2 className="mt-5 max-w-lg text-4xl font-black leading-[1] tracking-[-0.055em] text-[#071A2B] sm:text-5xl">
              Better information.
              <br />
              <span className="text-[#1769FF]">Better decisions.</span>
            </h2>

            <p className="mt-6 max-w-md tex..t-[15px] leading-7 text-slate-500">
              Good estimating starts with good information. ScopeVolt focuses
              on turning complex project details into something practical,
              organized, and easier to act on.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="h-12 w-1 rounded-full bg-gradient-to-b from-[#1769FF] to-[#EF4444]" />

              <div>
                <p className="text-sm font-extrabold text-[#071A2B]">
                  Precision is the priority.
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Built around the details that matter.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group relative bg-white p-7 transition-colors duration-500 hover:bg-[#F4F8FF] sm:p-8"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#1769FF] transition-all duration-300 group-hover:bg-[#1769FF] group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <span className="text-3xl font-black tracking-[-0.05em] text-slate-100 transition-colors duration-300 group-hover:text-[#1769FF]/15">
                      {item.value}
                    </span>
                  </div>

                  <h3 className="mt-12 text-lg font-extrabold tracking-[-0.025em] text-[#071A2B]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-7 h-px w-8 bg-[#EF4444] transition-all duration-500 group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}