"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  Calculator,
  FileSpreadsheet,
  Layers3,
  Ruler,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Quantity Takeoffs",
    description:
      "Detailed material quantities extracted from project drawings and specifications to give you a clear understanding of what your project requires.",
    icon: Ruler,
    tag: "Most Requested",
    image: "/quantity-takeoff.jpg",
    featured: true,
  },
  {
    number: "02",
    title: "Cost Estimating",
    description:
      "Structured construction estimates that help you understand project costs before committing resources.",
    icon: Calculator,
    image: "/cost-estimating.jpg",
  },
  {
    number: "03",
    title: "Material Takeoffs",
    description:
      "Organized material quantities prepared for accurate purchasing, planning, and bidding.",
    icon: Layers3,
    image: "/material-takeoffs.jpg",
  },
  {
    number: "04",
    title: "Bid Preparation",
    description:
      "Clear estimating documentation designed to help contractors prepare competitive and confident bids.",
    icon: FileSpreadsheet,
    image: "/bid-preparation.jpg",
  },
  {
    number: "05",
    title: "Commercial Estimating",
    description:
      "Scalable estimating support for commercial projects with detailed scope and quantity analysis.",
    icon: Building2,
    image: "/commercial-estimating.jpg",
  },
];

export default function Services() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-180px] top-[-160px] h-[420px] w-[420px] rounded-full bg-[#F5C63B]/5 blur-3xl" />

        <div className="absolute right-[-180px] top-[180px] h-[450px] w-[450px] rounded-full bg-slate-100/70 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#071A2B 1px, transparent 1px), linear-gradient(90deg, #071A2B 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#F5C63B]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#071A2B] sm:text-[11px]">
              Estimating Solutions — Scheduling — Cost Management
            </span>

            <span className="h-[2px] w-8 bg-[#F5C63B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-4xl font-black leading-[1.02] tracking-[-0.055em] text-[#071A2B] sm:text-5xl lg:text-6xl"
          >
            Built for Contractors,
            <br />
            Developers & Home Builders
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-6 max-w-3xl text-[15px] leading-7 text-slate-500 sm:text-[17px] sm:leading-8"
          >
            ScopeVolt is here to solve the critical estimating challenges
            faced by contractors, developers, and builders. Our approach
            combines detailed quantity takeoffs with accurate estimating
            solutions to help you win more profitable bids.
          </motion.p>

          {/* Special Offer */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-7 flex w-fit max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-[#F5C63B]/50 bg-[#F5C63B]/10 px-4 py-2.5 sm:px-5 sm:py-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B]">
              <span className="text-base font-black">%</span>
            </span>

            <span className="text-sm font-black text-[#071A2B]">
              Special Offer:
            </span>

            <span className="text-sm text-slate-600">
              Get 10% off your initial proposal with ScopeVolt.
            </span>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-4 sm:mt-16 lg:mt-20 lg:grid-cols-12">
          {/* Quantity Takeoffs */}
          <ServiceCard service={services[0]} featured />

          {/* Cost Estimating */}
          <ServiceCard service={services[1]} />

          {/* Material Takeoffs */}
          <ServiceCard service={services[2]} small />

          {/* Bid Preparation */}
          <ServiceCard service={services[3]} small />

          {/* Commercial Estimating */}
          <ServiceCard service={services[4]} small />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full bg-[#071A2B] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#F5C63B] hover:text-[#071A2B]"
          >
            View All Services

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#071A2B]/10">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  featured = false,
  small = false,
}: {
  service: (typeof services)[number];
  featured?: boolean;
  small?: boolean;
}) {
  const Icon = service.icon;

  /* =========================
     FEATURED CARD
  ========================= */
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7 }}
        whileHover={{ y: -5 }}
        className="group relative min-h-[390px] overflow-hidden rounded-[2rem] bg-[#071A2B] lg:col-span-7"
      >
        {/* Image */}
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 60vw"
          />

          {/* Dark Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A2B] via-[#071A2B]/85 to-[#071A2B]/20" />

          {/* Extra Overlay */}
          <div className="absolute inset-0 bg-[#071A2B]/20" />
        </div>

        {/* Decorative Dots */}
        <div className="absolute bottom-7 right-7 z-[1] grid grid-cols-5 gap-2 opacity-30">
          {Array.from({ length: 25 }).map((_, index) => (
            <span
              key={index}
              className="h-1 w-1 rounded-full bg-[#F5C63B]"
            />
          ))}
        </div>

        <div className="relative z-10 flex min-h-[390px] flex-col p-7 text-white sm:p-9">
          {/* Top */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black tracking-[-0.05em] text-[#F5C63B]">
                {service.number}
              </span>

              <span className="rounded-md bg-[#F5C63B] px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.12em] text-[#071A2B]">
                {service.tag}
              </span>
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm sm:flex">
              <Icon size={21} />
            </div>
          </div>

          {/* Content */}
          <div className="mt-auto max-w-[340px]">
            <div className="mb-4 h-[2px] w-10 bg-[#F5C63B]" />

            <h3 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              {service.title}
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/70 sm:text-[15px]">
              {service.description}
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm font-bold">
              <span>Explore Service</span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5C63B] text-[#071A2B] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  /* =========================
     NORMAL CARDS
  ========================= */
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      whileHover={{ y: -5 }}
      className={`group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_15px_45px_rgba(7,26,43,0.05)] transition-all duration-500 hover:border-[#F5C63B]/50 hover:shadow-[0_25px_65px_rgba(7,26,43,0.1)] ${
        small
          ? "min-h-[330px] lg:col-span-4"
          : "min-h-[390px] lg:col-span-5"
      }`}
    >
      {/* Image */}
      <div
        className={`absolute right-0 top-0 overflow-hidden ${
          small ? "h-full w-[58%]" : "h-[52%] w-full"
        }`}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 40vw"
        />

        {/* Image Fade */}
        <div
          className={`absolute inset-0 ${
            small
              ? "bg-gradient-to-r from-white via-white/80 to-transparent"
              : "bg-gradient-to-t from-white via-white/20 to-transparent"
          }`}
        />
      </div>

      {/* Number */}
      <div className="absolute left-6 top-6 z-10">
        <span className="text-2xl font-black tracking-[-0.05em] text-[#F5C63B]">
          {service.number}
        </span>
      </div>

      {/* Icon */}
      <div className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C63B] text-[#071A2B] shadow-lg shadow-[#F5C63B]/20 transition-transform duration-300 group-hover:rotate-3">
        <Icon size={21} strokeWidth={1.8} />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 flex h-full flex-col p-6 sm:p-7 ${
          small ? "max-w-[62%] sm:max-w-[60%]" : "pt-[55%]"
        }`}
      >
        <div className="mt-auto">
          <div className="mb-3 h-[2px] w-9 bg-[#F5C63B]" />

          <h3 className="text-xl font-black tracking-[-0.035em] text-[#071A2B] sm:text-2xl">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {service.description}
          </p>

          <div className="mt-5 flex items-center gap-3 text-sm font-bold text-[#071A2B]">
            <span>Learn More</span>

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-all duration-300 group-hover:border-[#F5C63B] group-hover:bg-[#F5C63B]">
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}