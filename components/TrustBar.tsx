"use client";

import { motion } from "motion/react";
import {
SiAutodesk,
SiSketchup,
} from "react-icons/si";

const trustItems = [
{
icon: SiAutodesk,
text: "AutoCAD",
color: "#0696D7",
},
{
icon: SiAutodesk,
text: "Revit",
color: "#186B9C",
},
{
icon: SiSketchup,
text: "SketchUp",
color: "#005F9E",
},
{
text: "Bluebeam Revu",
initials: "BR",
},
{
text: "PlanSwift",
initials: "PS",
},
{
text: "On-Screen Takeoff",
initials: "OST",
},
{
text: "FastDUCT",
initials: "FD",
},
{
text: "Xactimate",
initials: "XA",
},
{
text: "RSMeans",
initials: "RM",
},
{
text: "Craftsman",
initials: "CR",
},
{
text: "Lumion",
initials: "LU",
},
{
text: "V-Ray",
initials: "VR",
},
{
text: "3ds Max",
initials: "3D",
},
{
text: "Primavera P6",
initials: "P6",
},
{
text: "MS Project",
initials: "MS",
},
];

function SoftwareIcon({
icon: Icon,
initials,
color,
}: {
icon?: React.ComponentType<{ size?: number }>;
initials?: string;
color?: string;
}) {
if (Icon) {
return (
<span
className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-50"
style={{ color }}
>
<Icon size={18} />
</span>
);
}

return (
<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F5C63B]/15 text-[9px] font-black text-[#F5C63B]">
{initials}
</span>
);
}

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
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex w-max items-center"
      >
        {[0, 1].map((set) => (
          <div key={set} className="flex items-center">
            {trustItems.map((item, index) => (
              <div
                key={`${set}-${index}`}
                className="flex items-center"
              >
                <div className="flex items-center gap-3 px-6">
                  <SoftwareIcon
                    icon={item.icon}
                    initials={item.initials}
                    color={item.color}
                  />

                  <span className="whitespace-nowrap text-xs font-semibold text-[#071A2B]/80">
                    {item.text}
                  </span>
                </div>

                <span className="h-1 w-1 shrink-0 rounded-full bg-[#F5C63B]/60" />
              </div>
            ))}
          </div>
        ))}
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