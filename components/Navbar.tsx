"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
  Calculator,
  HardHat,
  Ruler,
  Building2,
  Home,
  Factory,
  Box,
  Sun,
  Wrench,
  UserCheck,
  CalendarDays,
} from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Blog & Insights", href: "/blog" },
  { name: "Contact", href: "/#contact" },
];

const generalServices = [
  {
    name: "Commercial Estimating",
    description: "Detailed cost estimates for commercial projects",
    icon: Calculator,
    href: "/services/cost-estimating",
  },
  {
    name: "Cost Estimating",
    description: "Accurate project cost planning and budgeting",
    icon: HardHat,
    href: "/services/construction-estimating",
  },
  {
    name: "Construction Estimating",
    description: "Detailed construction quantity and cost estimates",
    icon: Ruler,
    href: "/services/quantity-takeoffs",
  },
  {
    name: "Construction Takeoff",
    description: "Precise material quantities and takeoff reports",
    icon: Building2,
    href: "/services/commercial-estimating",
  },
  {
    name: "Residential Estimating",
    description: "Accurate estimates for residential projects",
    icon: Home,
    href: "/services/residential-estimating",
  },
  {
    name: "Industrial Estimating",
    description: "Detailed cost estimates for industrial projects",
    icon: Factory,
    href: "/services/industrial-estimating",
  },
];

const specializedServices = [
  {
    name: "Floor Plans",
    description: "Professional 2D and 3D floor plan layouts",
    icon: Box,
    href: "/services/3d-bim",
  },
  {
    name: "Preliminary Estimate",
    description: "Early-stage project cost projections",
    icon: Wrench,
    href: "/services/preliminary-estimates",
  },
  {
    name: "CPM Scheduling",
    description: "Project scheduling with Primavera P6 and MS Project",
    icon: CalendarDays,
    href: "/services/cpm-scheduling",
  },
  {
    name: "Estimating Consultant",
    description: "Expert estimating support across major trades",
    icon: Wrench,
    href: "/services/subcontractor-trades",
  },
  {
    name: "Quantity surveyor",
    description: "Quantity surveying and construction cost management",
    icon: Wrench,
    href: "/services/subcontractor-trades",
  },
];

const allServices = [...generalServices, ...specializedServices];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "border-b border-slate-200/70 bg-white/95 shadow-[0_8px_30px_rgba(7,26,43,0.08)] backdrop-blur-xl"
            : "bg-white"
        }`}
      >
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center"
          >
            <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/scope-volt logo.png"
                alt="ScopeVolt Logo"
                fill
                priority
                sizes="48px"
                className="object-contain"
              />
            </div>

            <div className="-ml-1 flex items-center text-[21px] font-extrabold tracking-[-0.045em]">
              <span className="text-[#071A2B]">Scope</span>
              <span className="text-[#F5C63B]">Volt</span>
              <span className="ml-[2px] text-[#071A2B]">.</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/"
              className="group relative text-[14px] font-semibold text-[#071A2B] transition-colors duration-300 hover:text-[#F5C63B]"
            >
              Home
              <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#F5C63B] transition-all duration-300 group-hover:w-full" />
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`group flex items-center gap-1.5 text-[14px] font-semibold transition-colors duration-300 ${
                  servicesOpen
                    ? "text-[#F5C63B]"
                    : "text-[#071A2B] hover:text-[#F5C63B]"
                }`}
              >
                Services

                <motion.span
                  animate={{
                    rotate: servicesOpen ? 180 : 0,
                  }}
                  transition={{ duration: 0.25 }}
                  className="mt-0.5"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </motion.span>
              </button>

              <AnimatePresence>
  {servicesOpen && (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setServicesOpen(false)}
        className="fixed inset-0 top-[78px] -z-10 bg-[#071A2B]/5"
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 10,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: 10,
          scale: 0.98,
        }}
        transition={{
          duration: 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute left-1/2 top-[44px] w-[720px] -translate-x-1/2"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_45px_rgba(7,26,43,0.12)]">
          <div className="grid grid-cols-3 gap-1">
            {allServices.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.name}
                  href={service.href}
                  onClick={() => setServicesOpen(false)}
                  className="group flex items-start gap-2.5 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-[#F5C63B]/10"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5C63B]/10 text-[#F5C63B] transition-all duration-200 group-hover:bg-[#F5C63B] group-hover:text-[#071A2B]">
                    <Icon size={15} strokeWidth={2.3} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold leading-5 text-[#475569] transition-colors group-hover:text-[#071A2B]">
                      {service.name}
                    </p>

                    <p className="mt-0.5 text-[10px] leading-4 text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>
            </div>

            {navLinks.slice(1).map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + index * 0.08,
                  duration: 0.4,
                }}
              >
                <Link
                  href={link.href}
                  className="group relative text-[14px] font-semibold text-[#071A2B] transition-colors duration-300 hover:text-[#F5C63B]"
                >
                  {link.name}

                  <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#F5C63B] transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="hidden lg:flex">
            <Link href="/#contact">
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-2 rounded-full bg-[#071A2B] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#F5C63B] hover:text-[#071A2B]"
              >
                Get a Free Quote

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#071A2B]/10">
                  <ArrowUpRight size={15} />
                </span>
              </motion.div>
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#071A2B] transition-all hover:border-[#F5C63B] hover:bg-[#F5C63B] lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#071A2B]/20 backdrop-blur-sm lg:hidden"
            onClick={closeMenu}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white px-7 pb-8 pt-28 shadow-2xl"
            >
              <nav className="flex flex-col">
                <Link
                  href="/"
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-slate-100 py-5 text-xl font-semibold text-[#071A2B]"
                >
                  Home

                  <ArrowUpRight
                    size={19}
                    className="text-[#F5C63B]"
                  />
                </Link>

                <div className="border-b border-slate-100">
                  <button
                    onClick={() =>
                      setMobileServicesOpen((prev) => !prev)
                    }
                    className="flex w-full items-center justify-between py-5 text-xl font-semibold text-[#071A2B]"
                  >
                    Services

                    <motion.span
                      animate={{
                        rotate: mobileServicesOpen ? 180 : 0,
                      }}
                    >
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4">
                          {allServices.map((service) => {
                            const Icon = service.icon;

                            return (
                              <Link
                                key={service.name}
                                href={service.href}
                                onClick={closeMenu}
                                className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-[#F5C63B]/10"
                              >
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5C63B]/10 text-[#F5C63B]">
                                  <Icon size={16} />
                                </div>

                                <span className="text-sm font-medium text-[#475569]">
                                  {service.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navLinks.slice(1).map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + index * 0.07,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between border-b border-slate-100 py-5 text-xl font-semibold text-[#071A2B]"
                    >
                      {link.name}

                      <ArrowUpRight
                        size={19}
                        className="text-[#F5C63B]"
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-auto pt-8"
              >
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5C63B] px-6 py-4 font-bold text-[#071A2B] transition-colors hover:bg-[#071A2B] hover:text-white"
                >
                  Get a Free Quote
                  <ArrowUpRight size={18} />
                </Link>

                <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                  Accurate estimating.
                  <br />
                  Smarter bidding. Better results.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}