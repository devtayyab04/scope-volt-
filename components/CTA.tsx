"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Zap } from "lucide-react";

const benefits = [
  "Clear project scope",
  "Organized estimating",
  "Bid-ready information",
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"
      >
        <div className="relative overflow-hidden rounded-[2rem] bg-[#071A2B] px-7 py-14 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Grid texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Gold glow */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#F5C63B]/15 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-[#F5C63B]/[0.06] blur-3xl" />

          {/* Decorative circle */}
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -right-20 bottom-[-120px] hidden h-72 w-72 rounded-full border border-[#F5C63B]/15 lg:block"
          />

          <motion.div
            animate={{
              rotate: [360, 0],
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -left-32 top-[-160px] hidden h-80 w-80 rounded-full border border-white/[0.06] lg:block"
          />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            {/* Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur-sm"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5C63B]">
                  <Zap
                    size={12}
                    className="fill-[#071A2B] text-[#071A2B]"
                  />
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
                  Ready when you are
                </span>
              </motion.div>

              <h2 className="max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
                Have a project
                <br />
                <span className="text-[#F5C63B]">
                  worth bidding on?
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/50 sm:text-base">
                Give your project the clarity it needs before you submit
                your next bid. Send your plans and let ScopeVolt help you
                understand the scope.
              </p>

              {/* Benefits */}
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2 text-xs font-semibold text-white/60"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C63B]/15">
                      <Check
                        size={11}
                        strokeWidth={3}
                        className="text-[#F5C63B]"
                      />
                    </span>

                    {benefit}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="lg:min-w-[255px]">
              <Link href="/contact">
                <motion.div
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex w-full items-center justify-between rounded-2xl bg-[#F5C63B] p-2 pl-6 text-[#071A2B] shadow-[0_20px_50px_rgba(0,0,0,0.22)] transition-all duration-300 hover:bg-[#FFD45A]"
                >
                  <span className="text-sm font-extrabold">
                    Get Your Estimate
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071A2B] text-[#F5C63B] transition-all duration-300 group-hover:bg-white group-hover:text-[#071A2B]">
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </span>
                </motion.div>
              </Link>

              <p className="mt-4 text-center text-[10px] font-medium text-white/30">
                Start with your project details
              </p>
            </div>
          </div>

          {/* Bottom accent */}
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#F5C63B]" />
        </div>
      </motion.div>
    </section>
  );
}