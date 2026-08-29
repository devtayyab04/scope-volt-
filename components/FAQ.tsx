"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What information do you need to get started?",
    answer:
      "You can start by sharing your project drawings, plans, specifications, and any relevant project requirements. The exact information needed can vary depending on the scope of the project.",
  },
  {
    question: "What types of estimating services do you provide?",
    answer:
      "ScopeVolt provides support for quantity takeoffs, material takeoffs, cost estimating, bid preparation, and other project-specific estimating requirements.",
  },
  {
    question: "How do I submit my project?",
    answer:
      "Use the contact form to provide your project details and upload the relevant documents. Our team can review the information and determine the appropriate next step.",
  },
  {
    question: "How long does an estimate take?",
    answer:
      "Turnaround depends on the size, complexity, and documentation available for the project. Once the scope is reviewed, an appropriate timeline can be discussed.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Blueprint Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#071A2B 1px, transparent 1px), linear-gradient(90deg, #071A2B 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Subtle Golden Glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[400px] w-[400px] rounded-full bg-[#F5C63B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#F5C63B]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#071A2B]">
              Frequently Asked
            </span>

            <span className="h-[2px] w-8 bg-[#F5C63B]" />
          </div>

          <h2 className="mt-5 text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#071A2B] sm:text-5xl lg:text-6xl">
            Questions before
            <br />
            <span className="text-[#F5C63B]">you get started?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-500">
            Find answers to common questions about our estimating services
            and project process.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="mx-auto mt-12 max-w-4xl space-y-3 sm:mt-14">
          {faqs.map((faq, index) => {
            const isOpen = active === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#071A2B] bg-[#071A2B]"
                    : "border-slate-200 bg-white hover:border-[#F5C63B]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-black transition-all duration-300 ${
                        isOpen
                          ? "bg-[#F5C63B] text-[#071A2B]"
                          : "bg-[#F7F7F5] text-slate-400 group-hover:bg-[#F5C63B]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-bold sm:text-[15px] ${
                        isOpen ? "text-white" : "text-[#071A2B]"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-white/10 text-[#F5C63B]"
                        : "bg-slate-100 text-[#071A2B]"
                    }`}
                  >
                    <ChevronDown size={16} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: {
                          duration: 0.35,
                          ease: [0.4, 0, 0.2, 1],
                        },
                        opacity: {
                          duration: 0.2,
                        },
                      }}
                    >
                      <div className="border-t border-white/10 px-5 pb-6 pt-4 sm:px-7 sm:pb-7 sm:pl-[76px]">
                        <div className="flex gap-3">
                          <HelpCircle
                            size={16}
                            className="mt-0.5 shrink-0 text-[#F5C63B]"
                          />

                          <p className="max-w-2xl text-sm leading-6 text-white/50">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Small CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-8 flex max-w-4xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div>
            <p className="text-sm font-extrabold text-[#071A2B]">
              Still have questions?
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Send us your project details and we&apos;ll guide you through
              the next step.
            </p>
          </div>

          <a
            href="/contact"
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#071A2B] px-5 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F5C63B] hover:text-[#071A2B]"
          >
            Contact Us

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}