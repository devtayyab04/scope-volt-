"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  ClipboardCheck,
  FileSearch,
  Send,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Send Your Plans",
    description:
      "Share your drawings, specifications, and project requirements with our team.",
    icon: Send,
  },
  {
    number: "02",
    title: "We Review the Scope",
    description:
      "Your plans are carefully reviewed to understand quantities, materials, and project requirements.",
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Build the Estimate",
    description:
      "Relevant quantities and estimating details are organized into a clear project-ready format.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Receive Your Estimate",
    description:
      "Get the completed estimating information ready to support your next bidding decision.",
    icon: ClipboardCheck,
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-[#071A2B] py-20 sm:py-24 lg:py-28">
      {/* Subtle blueprint grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* Golden glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-[#F5C63B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#F5C63B]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
              How It Works
            </span>

            <span className="h-[2px] w-8 bg-[#F5C63B]" />
          </div>

          <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
            From plans
            <br />
            to{" "}
            <span className="text-[#F5C63B]">
              bid-ready estimates.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-white/50 sm:text-base">
            A simple, transparent process designed to turn your project
            information into clear estimating insight without unnecessary
            complexity.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative mt-16 lg:mt-20">
          {/* Connector */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-white/10 lg:block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3 }}
              className="h-full bg-[#F5C63B]/60"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative"
                >
                  {/* Step icon */}
                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#071A2B] shadow-[0_0_0_8px_#071A2B]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B] transition-transform duration-300 group-hover:rotate-12">
                      <Icon size={19} strokeWidth={2.2} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className="relative mt-7 h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 transition-all duration-500 group-hover:border-[#F5C63B]/40 group-hover:bg-white/[0.07] sm:p-7">
                    {/* Top row */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                        Step {step.number}
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F5C63B]"
                      />
                    </div>

                    {/* Number */}
                    <div className="pointer-events-none absolute right-5 top-12 text-6xl font-black leading-none tracking-[-0.08em] text-white/[0.035]">
                      {step.number}
                    </div>

                    <h3 className="relative mt-7 text-xl font-black tracking-[-0.03em] text-white sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="relative mt-3 text-sm leading-6 text-white/45">
                      {step.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C63B]" />

                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30">
                        ScopeVolt Workflow
                      </span>
                    </div>

                    {/* Gold bottom line */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.9,
                        delay: 0.3 + index * 0.1,
                      }}
                      className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#F5C63B] to-transparent"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B]">
              <Sparkles size={14} />
            </span>

            <span className="text-xs font-semibold text-white/60">
              Simple process. Clear outcome.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}