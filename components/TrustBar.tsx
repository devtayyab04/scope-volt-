"use client";
import Image from "next/image";
import { motion } from "motion/react";

const trustItems = [
{ text: "AutoCAD", image: "/software/autocad.png" },
{ text: "Revit", image: "/software/revit.png" },
{ text: "SketchUp", image: "/software/sketchup.png" },
{ text: "Bluebeam Revu", image: "/software/bluebeam.png" },
{ text: "PlanSwift", image: "/software/planswift.png" },
{ text: "Lumion", image: "/software/lumion.png" },
];

export default function TrustBar() {
return (
<section className="border-b border-slate-100 bg-white pt-[105px]">
<div className="mx-auto flex max-w-7xl items-center px-5 sm:px-8 lg:px-10">
<div className="relative z-10 hidden shrink-0 border-r border-slate-200 bg-white py-6 pr-7 lg:block">
<p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
Why ScopeVolt
</p>

      <div className="mt-1 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#F5C63B]" />
        <span className="text-sm font-bold text-[#071A2B]">
          Built for better bids
        </span>
      </div>
    </div>

    <div className="relative flex-1 overflow-hidden py-5">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-white to-transparent" />

      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-white to-transparent" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex w-max items-center"
      >
        <div className="flex items-center">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="flex items-center gap-3 px-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                  <Image
                    src={item.image}
                    alt={`${item.text} logo`}
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </span>

                <span className="whitespace-nowrap text-xs font-semibold text-[#071A2B]/80">
                  {item.text}
                </span>
              </div>

              <span className="h-1 w-1 shrink-0 rounded-full bg-[#F5C63B]/60" />
            </div>
          ))}
        </div>

        <div className="flex items-center">
          {trustItems.map((item, index) => (
            <div key={index + 100} className="flex items-center">
              <div className="flex items-center gap-3 px-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1.5">
                  <Image
                    src={item.image}
                    alt={`${item.text} logo`}
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </span>

                <span className="whitespace-nowrap text-xs font-semibold text-[#071A2B]/80">
                  {item.text}
                </span>
              </div>

              <span className="h-1 w-1 shrink-0 rounded-full bg-[#F5C63B]/60" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>

  <div className="border-t border-slate-100 px-5 py-3 lg:hidden">
    <div className="flex items-center justify-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C63B]" />

      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
        Built for better bids
      </span>

      <span className="h-1.5 w-1.5 rounded-full bg-[#F5C63B]" />
    </div>
  </div>
</section>

);
}