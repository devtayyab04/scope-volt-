"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  FileCheck2,
  Layers3,
  Ruler,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Ruler,
    title: "Quantity Takeoffs",
    description:
      "Get organized quantity information from your project drawings so you can understand the materials and scope involved before moving into the bidding stage.",
    points: [
      "Detailed quantity breakdowns",
      "Drawing-based measurements",
      "Trade-specific organization",
    ],
  },
  {
    number: "02",
    icon: Layers3,
    title: "Material Takeoffs",
    description:
      "Turn project plans into structured material information that makes procurement, budgeting, and estimating easier to manage.",
    points: [
      "Material quantity identification",
      "Organized takeoff information",
      "Project-specific breakdowns",
    ],
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Cost Estimating",
    description:
      "Build a clearer picture of potential project costs using organized quantities and relevant estimating information.",
    points: [
      "Cost-oriented project analysis",
      "Quantity-based estimating",
      "Clear estimating structure",
    ],
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Bid Preparation",
    description:
      "Prepare your project information in a way that makes reviewing scope, quantities, and pricing easier before submitting a bid.",
    points: [
      "Bid-ready project information",
      "Scope organization",
      "Review-friendly documentation",
    ],
  },
];

const workflow = [
  {
    number: "01",
    title: "Submit",
    text: "Send your drawings, plans, and project requirements.",
  },
  {
    number: "02",
    title: "Review",
    text: "We analyze the available information and project scope.",
  },
  {
    number: "03",
    title: "Estimate",
    text: "Relevant quantities and estimating details are organized.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "Receive information prepared for your next project decision.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#071A2B]">
      {/* HERO */}

      <section className="relative bg-[#071A2B] px-5 pb-20 pt-32 text-white sm:px-8 sm:pb-24 sm:pt-40 lg:px-10 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.05]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "65px 65px",
            }}
          />
        </div>

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#1769FF]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF4444]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4D8DFF]">
                ScopeVolt Services
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[0.94] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
              Estimating built
              <br />
              around your <span className="text-[#4D8DFF]">scope.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-7 text-white/45 sm:text-lg">
              From quantity takeoffs to bid preparation, ScopeVolt helps turn
              project drawings and requirements into structured estimating
              information.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#1769FF] px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:bg-[#0F5BE0] hover:shadow-[0_15px_40px_rgba(23,105,255,0.25)]"
            >
              Start Your Project

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>

            <Link
              href="#services"
              className="rounded-full border border-white/10 px-6 py-3.5 text-sm font-bold text-white/60 transition-colors hover:border-white/25 hover:text-white"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1769FF]">
              What We Do
            </span>

            <h2 className="mt-5 text-4xl font-black leading-[1] tracking-[-0.055em] sm:text-5xl">
              The details behind
              <br />
              <span className="text-[#1769FF]">better bids.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg leading-8 text-slate-500">
              Construction projects involve a lot of information. Drawings,
              quantities, materials, pricing, and scope all need to come
              together before a confident bid can be prepared.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              ScopeVolt focuses on organizing that information so contractors,
              builders, and project teams can spend less time trying to
              understand the numbers and more time making decisions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="bg-[#F4F8FF] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF4444]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1769FF]">
                Our Capabilities
              </span>
            </div>

            <h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1] tracking-[-0.055em] sm:text-5xl">
              Everything starts with
              <br />
              <span className="text-[#1769FF]">the right scope.</span>
            </h2>
          </motion.div>

          <div className="mt-14 space-y-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                  }}
                  className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 transition-all duration-500 hover:border-[#1769FF]/20 hover:shadow-[0_25px_60px_rgba(7,26,43,0.07)] sm:p-8 lg:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-[100px_1fr_auto] lg:items-start">
                    <div>
                      <span className="text-4xl font-black tracking-[-0.06em] text-slate-100 transition-colors duration-300 group-hover:text-[#1769FF]/15">
                        {service.number}
                      </span>

                      <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#1769FF] transition-all duration-300 group-hover:bg-[#1769FF] group-hover:text-white">
                        <Icon size={20} />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-2xl font-black tracking-[-0.035em] sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-[15px]">
                        {service.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                        {service.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-center gap-2 text-xs font-bold text-slate-600"
                          >
                            <Check
                              size={14}
                              className="text-[#1769FF]"
                            />

                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="hidden lg:block">
                      <motion.div
                        whileHover={{ rotate: 45 }}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors group-hover:border-[#1769FF]/20 group-hover:text-[#1769FF]"
                      >
                        <ArrowRight size={17} />
                      </motion.div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#1769FF] to-[#EF4444] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}

      <section className="bg-[#071A2B] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#4D8DFF]">
                The Workflow
              </span>

              <h2 className="mt-5 text-4xl font-black leading-[1] tracking-[-0.055em] sm:text-5xl">
                Simple input.
                <br />
                <span className="text-[#4D8DFF]">Useful output.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/40">
                We keep the process focused so you can get from project
                information to estimating insight without unnecessary steps.
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute bottom-8 left-[22px] top-8 w-px bg-gradient-to-b from-[#1769FF] via-white/10 to-[#EF4444] sm:left-[27px]" />

              <div className="space-y-4">
                {workflow.map((item, index) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                    className="relative flex gap-5 pl-0"
                  >
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#071A2B] text-[10px] font-black text-[#4D8DFF]">
                      {item.number}
                    </div>

                    <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-[#1769FF]/30 hover:bg-white/[0.06] sm:p-6">
                      <h3 className="font-black">{item.title}</h3>

                      <p className="mt-2 text-sm leading-6 text-white/40">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#1769FF] px-7 py-10 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
              Ready to get started?
            </p>

            <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              Let&apos;s turn your project scope into something actionable.
            </h2>
          </div>

          <Link
            href="/contact"
            className="group flex shrink-0 items-center gap-4 rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#071A2B] transition-all duration-300 hover:bg-[#071A2B] hover:text-white"
          >
            Get Started

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1769FF] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#1769FF]">
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
}