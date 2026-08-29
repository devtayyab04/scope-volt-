"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FormEvent, useState } from "react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@scopevolt.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (000) 000-0000",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Available Worldwide",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      {/* Subtle background grid */}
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

      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[#F5C63B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5C63B]" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#071A2B]">
                Get In Touch
              </span>
            </div>

            <h2 className="mt-5 max-w-xl text-4xl font-black leading-[0.98] tracking-[-0.055em] text-[#071A2B] sm:text-5xl lg:text-6xl">
              Let's scope your
              <br />
              <span className="text-[#F5C63B]">next project.</span>
            </h2>

            <p className="mt-6 max-w-md text-[15px] leading-7 text-slate-500">
              Tell us a little about your project and what you need. Our team
              can review the details and help determine the right estimating
              support.
            </p>

            {/* Contact information */}
            <div className="mt-9 space-y-3">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C63B]/50 hover:shadow-[0_15px_35px_rgba(7,26,43,0.06)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071A2B] text-[#F5C63B] transition-colors duration-300 group-hover:bg-[#F5C63B] group-hover:text-[#071A2B]">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        {item.label}
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#071A2B]">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Dark project card */}
            <div className="relative mt-8 overflow-hidden rounded-[2rem] bg-[#071A2B] p-7 text-white">
              {/* Grid */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                    backgroundSize: "55px 55px",
                  }}
                />
              </div>

              {/* Gold glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#F5C63B]/15 blur-3xl" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5C63B] text-[#071A2B]">
                  <Building2 size={19} />
                </div>

                <h3 className="mt-6 text-xl font-black tracking-tight">
                  Have a project ready?
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-white/45">
                  Send over the details and start the conversation with our
                  estimating team.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#F5C63B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5C63B]" />
                  Start your project inquiry
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_70px_rgba(7,26,43,0.06)] sm:p-8 lg:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[560px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B] shadow-lg shadow-[#F5C63B]/20">
                  <Check size={28} />
                </div>

                <h3 className="mt-7 text-2xl font-black text-[#071A2B]">
                  Thanks for reaching out.
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                  Your project inquiry has been received. We&apos;ll review
                  the information and get back to you.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 text-sm font-bold text-[#071A2B] underline decoration-[#F5C63B] decoration-2 underline-offset-4 transition-colors hover:text-[#F5C63B]"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Form header */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#071A2B]">
                      Project Inquiry
                    </p>

                    <h3 className="mt-1 text-xl font-black text-[#071A2B]">
                      Tell us about your project
                    </h3>
                  </div>

                  <span className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B] sm:flex">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Fields */}
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs font-bold text-[#071A2B]"
                    >
                      Full Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#071A2B] outline-none transition-all placeholder:text-slate-300 focus:border-[#F5C63B] focus:ring-4 focus:ring-[#F5C63B]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-bold text-[#071A2B]"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#071A2B] outline-none transition-all placeholder:text-slate-300 focus:border-[#F5C63B] focus:ring-4 focus:ring-[#F5C63B]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="text-xs font-bold text-[#071A2B]"
                    >
                      Company
                    </label>

                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Company name"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#071A2B] outline-none transition-all placeholder:text-slate-300 focus:border-[#F5C63B] focus:ring-4 focus:ring-[#F5C63B]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="text-xs font-bold text-[#071A2B]"
                    >
                      Service
                    </label>

                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#071A2B] outline-none transition-all focus:border-[#F5C63B] focus:ring-4 focus:ring-[#F5C63B]/10"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option value="quantity-takeoffs">
                        Quantity Takeoffs
                      </option>
                      <option value="cost-estimating">
                        Cost Estimating
                      </option>
                      <option value="material-takeoffs">
                        Material Takeoffs
                      </option>
                      <option value="bid-preparation">
                        Bid Preparation
                      </option>
                      <option value="commercial-estimating">
                        Commercial Estimating
                      </option>
                    </select>
                  </div>
                </div>

                {/* Project details */}
                <div className="mt-5">
                  <label
                    htmlFor="project"
                    className="text-xs font-bold text-[#071A2B]"
                  >
                    Project Details
                  </label>

                  <textarea
                    id="project"
                    name="project"
                    required
                    rows={5}
                    placeholder="Tell us about your project, scope, timeline, or anything else we should know..."
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm leading-6 text-[#071A2B] outline-none transition-all placeholder:text-slate-300 focus:border-[#F5C63B] focus:ring-4 focus:ring-[#F5C63B]/10"
                  />
                </div>

                {/* File upload */}
                <div className="mt-5">
                  <label
                    htmlFor="file"
                    className="text-xs font-bold text-[#071A2B]"
                  >
                    Project Files
                  </label>

                  <label
                    htmlFor="file"
                    className="mt-2 flex min-h-24 cursor-pointer items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center transition-colors hover:border-[#F5C63B] hover:bg-[#F5C63B]/5"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#071A2B]">
                        Upload project files
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        Plans, drawings, specifications, or other relevant
                        documents
                      </p>
                    </div>

                    <input
                      id="file"
                      name="file"
                      type="file"
                      className="hidden"
                      multiple
                    />
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group mt-7 flex h-14 w-full items-center justify-between rounded-xl bg-[#F5C63B] px-5 text-sm font-extrabold text-[#071A2B] transition-all duration-300 hover:bg-[#071A2B] hover:text-white hover:shadow-[0_15px_35px_rgba(7,26,43,0.18)]"
                >
                  <span>Send Project Inquiry</span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#071A2B] text-white transition-all duration-300 group-hover:bg-[#F5C63B] group-hover:text-[#071A2B] group-hover:rotate-45">
                    <ArrowUpRight size={17} />
                  </span>
                </button>

                <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">
                  By submitting this form, you&apos;re requesting information
                  about ScopeVolt&apos;s estimating services.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}