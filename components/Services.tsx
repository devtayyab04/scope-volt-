"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Calculator,
  Ruler,
  ScanLine,
  Sun,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "2D & 3D CAD Drafting",
    description:
      "Professional 2D and 3D CAD drafting for accurate architectural and construction documentation.",
    features: [
      "Floor Plans",
      "Elevations",
      "Sections",
      "As-Built Drawings",
      "Construction Drawings",
      "CAD Conversion",
      "3D Models",
    ],
    icon: Ruler,
    tag: "Most Requested",
    image: "/cad-drafting.jpeg",
    featured: true,
  },
  {
    number: "02",
    title: "Construction Estimation",
    description:
      "Detailed construction estimating and takeoff support for residential, commercial, and trade-specific projects.",
    features: [
      "Quantity Takeoffs",
      "Material Takeoffs",
      "Cost Estimating",
      "Bid Estimates",
      "Residential Estimating",
      "Commercial Estimating",
      "Trade Estimates",
    ],
    icon: Calculator,
    image: "/construction-estimation.jpg",
  },
  {
    number: "03",
    title: "Solar Design & Drafting",
    description:
      "Professional solar drafting and design support for accurate project documentation and PV plan sets.",
    features: [
      "PV Permit Plans",
      "Solar Layouts",
      "Single-Line Diagrams",
      "Site Plans",
      "Roof Plans",
      "Electrical Plans",
    ],
    icon: Sun,
    image: "/solar-design.jpeg",
  },
  {
    number: "04",
    title: "Matterport to AutoCAD",
    description:
      "Convert Matterport scans into accurate, organized, and professionally drafted AutoCAD documentation.",
    features: [
      "2D CAD Floor Plans",
      "Existing Conditions",
      "As-Built Drawings",
      "Elevations",
      "Sections",
      "DWG Conversion",
    ],
    icon: ScanLine,
    tag: "Specialized Service",
    image: "/matterport-to-autocad.jpeg",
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
              CAD Drafting — Estimation — Solar — Matterport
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
            Technical Production Support
            <br />
            for the Built Environment
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-6 max-w-3xl text-[15px] leading-7 text-slate-500 sm:text-[17px] sm:leading-8"
          >
            From CAD drafting and construction estimating to solar plan sets
            and Matterport conversions, ScopeVolt provides accurate and
            reliable production support for architects, contractors,
            engineers, developers, and solar professionals.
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
          {/* 2D & 3D CAD Drafting */}
          <ServiceCard service={services[0]} featured />

          {/* Construction Estimation */}
          <ServiceCard service={services[1]} />

          {/* Solar Design & Drafting */}
          <ServiceCard service={services[2]} small />

          {/* Matterport to AutoCAD */}
          <ServiceCard service={services[3]} small />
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
        className="group relative min-h-[440px] overflow-hidden rounded-[2rem] bg-[#071A2B] lg:col-span-7"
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A2B] via-[#071A2B]/90 to-[#071A2B]/30" />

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

        <div className="relative z-10 flex min-h-[440px] flex-col p-7 text-white sm:p-9">
          {/* Top */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black tracking-[-0.05em] text-[#F5C63B]">
                {service.number}
              </span>

              {service.tag && (
                <span className="rounded-md bg-[#F5C63B] px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.12em] text-[#071A2B]">
                  {service.tag}
                </span>
              )}
            </div>

            <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm sm:flex">
              <Icon size={21} />
            </div>
          </div>

          {/* Content */}
          <div className="mt-auto max-w-[520px]">
            <div className="mb-4 h-[2px] w-10 bg-[#F5C63B]" />

            <h3 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">
              {service.title}
            </h3>

            <p className="mt-4 max-w-[480px] text-sm leading-6 text-white/70 sm:text-[15px]">
              {service.description}
            </p>

            {/* Features */}
            <div className="mt-5 flex max-w-[520px] flex-wrap gap-2">
              {service.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/85 backdrop-blur-sm"
                >
                  {feature}
                </span>
              ))}
            </div>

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
          ? "min-h-[400px] lg:col-span-6"
          : "min-h-[440px] lg:col-span-5"
      }`}
    >
      {/* Image */}
      <div
        className={`absolute right-0 top-0 overflow-hidden ${
          small ? "h-full w-[48%]" : "h-[45%] w-full"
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
              ? "bg-gradient-to-r from-white via-white/90 to-transparent"
              : "bg-gradient-to-t from-white via-white/30 to-transparent"
          }`}
        />
      </div>

      {/* Number */}
      <div className="absolute left-6 top-6 z-10">
        <span className="text-2xl font-black tracking-[-0.05em] text-[#F5C63B]">
          {service.number}
        </span>
      </div>

      {/* Tag */}
      {service.tag && (
        <div className="absolute left-16 top-6 z-10">
          <span className="rounded-md bg-[#F5C63B]/15 px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.1em] text-[#071A2B]">
            {service.tag}
          </span>
        </div>
      )}

      {/* Icon */}
      <div className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C63B] text-[#071A2B] shadow-lg shadow-[#F5C63B]/20 transition-transform duration-300 group-hover:rotate-3">
        <Icon size={21} strokeWidth={1.8} />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 flex h-full flex-col p-6 sm:p-7 ${
          small ? "max-w-[70%] sm:max-w-[68%]" : "pt-[48%]"
        }`}
      >
        <div className="mt-auto">
          <div className="mb-3 h-[2px] w-9 bg-[#F5C63B]" />

          <h3 className="text-xl font-black tracking-[-0.035em] text-[#071A2B] sm:text-2xl">
            {service.title}
          </h3>

          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
            {service.description}
          </p>

          {/* Features */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {service.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-600"
              >
                {feature}
              </span>
            ))}
          </div>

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