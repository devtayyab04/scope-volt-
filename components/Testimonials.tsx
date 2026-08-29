"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "ScopeVolt helped us bring more clarity to the estimating process and made it easier to understand the details before moving forward.",
    name: "Client Name",
    role: "General Contractor",
    company: "Company Name",
  },
  {
    quote:
      "The organized approach made reviewing project quantities much simpler for our team.",
    name: "Client Name",
    role: "Project Manager",
    company: "Company Name",
  },
  {
    quote:
      "Having the scope clearly structured gave our team more confidence when preparing the bid.",
    name: "Client Name",
    role: "Construction Professional",
    company: "Company Name",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F4F8FF] py-24 sm:py-28 lg:py-36"
    >
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#1769FF]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#EF4444]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1769FF]">
                Client Perspective
              </span>
            </div>

            <h2 className="mt-5 max-w-2xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#071A2B] sm:text-5xl lg:text-6xl">
              Built to make
              <br />
              <span className="text-[#1769FF]">work easier.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2.5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    className="fill-[#EF4444] text-[#EF4444]"
                  />
                ))}
              </div>

              <span className="text-xs font-bold text-[#071A2B]">
                Client-first approach
              </span>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="group relative overflow-hidden rounded-[2rem] bg-[#071A2B] p-7 text-white sm:p-10 lg:p-12"
          >
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1769FF]/20 blur-3xl" />

            <div className="pointer-events-none absolute right-8 top-8 text-white/[0.04]">
              <Quote size={120} strokeWidth={1} />
            </div>

            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1769FF]">
                  <Quote size={20} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
                  Featured Review
                </span>
              </div>

              <blockquote className="mt-12 max-w-3xl text-2xl font-bold leading-[1.25] tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                “{testimonials[0].quote}”
              </blockquote>

              <div className="mt-auto pt-12">
                <div className="h-px w-full bg-white/10" />

                <div className="mt-5 flex items-center justify-between gap-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sm font-black">
                      CN
                    </div>

                    <div>
                      <p className="text-sm font-bold">
                        {testimonials[0].name}
                      </p>

                      <p className="mt-0.5 text-xs text-white/40">
                        {testimonials[0].role} · {testimonials[0].company}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ rotate: 45 }}
                    className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/10 sm:flex"
                  >
                    <ArrowUpRight size={16} />
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-4">
            {testimonials.slice(1).map((testimonial, index) => (
              <motion.div
                key={testimonial.quote}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-7 transition-all duration-500 hover:border-[#1769FF]/20 hover:shadow-[0_20px_50px_rgba(7,26,43,0.07)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F8FF] text-[#1769FF]">
                    <Quote size={17} />
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.15em] text-slate-200">
                    0{index + 2}
                  </span>
                </div>

                <p className="mt-8 text-[15px] font-semibold leading-6 text-[#071A2B]">
                  “{testimonial.quote}”
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071A2B] text-[10px] font-black text-white">
                    CN
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#071A2B]">
                      {testimonial.name}
                    </p>

                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#1769FF] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}