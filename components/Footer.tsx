"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Process", href: "/process" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

const services = [
  "Quantity Takeoffs",
  "Cost Estimating",
  "Material Takeoffs",
  "Bid Preparation",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071A2B] text-white">
      {/* Background grid */}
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

      {/* Gold ambient glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#F5C63B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-white/10 py-14 sm:py-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.9fr] lg:gap-10">
            {/* Brand */}
            <div>
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5C63B] text-sm font-black text-[#071A2B]">
                  SV
                </span>

                <span className="text-xl font-black tracking-[-0.04em]">
                  Scope<span className="text-[#F5C63B]">Volt</span>
                </span>
              </Link>

              <p className="mt-6 max-w-sm text-sm leading-6 text-white/40">
                Clear estimating. Better scope. Smarter project decisions.
                ScopeVolt helps turn project details into practical
                estimating information.
              </p>

              <Link
                href="/contact"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#F5C63B] px-5 py-2.5 text-xs font-extrabold text-[#071A2B] transition-all duration-300 hover:bg-white"
              >
                Start a Project

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#071A2B] text-white transition-all duration-300 group-hover:bg-[#F5C63B] group-hover:text-[#071A2B]">
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>
              </Link>
            </div>

            {/* Navigation */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                Navigation
              </p>

              <div className="mt-5 space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block w-fit text-sm text-white/45 transition-colors duration-200 hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                Services
              </p>

              <div className="mt-5 space-y-3">
                {services.map((service) => (
                  <Link
                    key={service}
                    href="/services"
                    className="block w-fit text-sm text-white/45 transition-colors duration-200 hover:text-white"
                  >
                    {service}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                Contact
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <Mail
                    size={16}
                    className="mt-0.5 shrink-0 text-[#F5C63B]"
                  />

                  <span className="text-sm text-white/45">
                    hello@scopevolt.com
                  </span>
                </div>

                <div className="flex gap-3">
                  <Phone
                    size={16}
                    className="mt-0.5 shrink-0 text-[#F5C63B]"
                  />

                  <span className="text-sm text-white/45">
                    +1 (000) 000-0000
                  </span>
                </div>

                <div className="flex gap-3">
                  <MapPin
                    size={16}
                    className="mt-0.5 shrink-0 text-[#F5C63B]"
                  />

                  <span className="text-sm text-white/45">
                    Available Worldwide
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} ScopeVolt. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-[11px] text-white/30 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-[11px] text-white/30 transition-colors hover:text-white"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* Gold bottom accent */}
      <div className="h-1 bg-[#F5C63B]" />
    </footer>
  );
}