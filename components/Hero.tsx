"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
ArrowUpRight,
Check,
FileCheck2,
Users,
Zap,
} from "lucide-react";

const heroImages = [
"/hero-estimating-1.jpg",
"/hero-estimating-2.jpg",
"/hero-estimating-3.jpg",
"/hero-estimating-4.webp",
];

const stats = [
{
icon: FileCheck2,
value: "99%",
title: "Accuracy",
description: "Precise estimating you can trust",
},
{
icon: Zap,
value: "24-Hour",
title: "Turnaround",
description: "Fast delivery when deadlines matter",
},
{
icon: Users,
value: "15+",
title: "Years Experience",
description: "Professional estimating expertise",
},
];

const typeText = "CAD Drafting, Estimation & Solar Design — Built for Construction Teams";

const fadeUp = {
hidden: {
opacity: 0,
y: 35,
},
visible: {
opacity: 1,
y: 0,
},
};

export default function Hero() {
const [currentImage, setCurrentImage] = useState(0);
const [typedText, setTypedText] = useState("");
const [isDeleting, setIsDeleting] = useState(false);

useEffect(() => {
const interval = setInterval(() => {
setCurrentImage((prev) => (prev + 1) % heroImages.length);
}, 5000);

return () => clearInterval(interval);


}, []);

useEffect(() => {
const typingSpeed = isDeleting ? 45 : 85;

const timeout = setTimeout(() => {
  if (!isDeleting) {
    if (typedText.length < typeText.length) {
      setTypedText(typeText.slice(0, typedText.length + 1));
    } else {
      setIsDeleting(true);
    }
  } else {
    if (typedText.length > 0) {
      setTypedText(typeText.slice(0, typedText.length - 1));
    } else {
      setIsDeleting(false);
    }
  }
}, typedText.length === typeText.length && !isDeleting ? 1800 : typingSpeed);

return () => clearTimeout(timeout);


}, [typedText, isDeleting]);

return (
<section className="relative overflow-visible bg-[#071A2B]">
<div className="absolute inset-0 overflow-hidden">
{heroImages.map((image, index) => (
<motion.div
key={image}
initial={{ opacity: 0 }}
animate={{
opacity: currentImage === index ? 1 : 0,
scale: currentImage === index ? 1.05 : 1,
}}
transition={{
opacity: {
duration: 1.2,
ease: "easeInOut",
},
scale: {
duration: 6,
ease: "linear",
},
}}
className="absolute inset-0 bg-cover bg-center bg-no-repeat"
style={{
backgroundImage: `url('${image}')`,
}}
/>
))}

    <div className="absolute inset-0 bg-[#071A2B]/60" />

    <div className="absolute right-[-10%] top-[5%] h-[550px] w-[550px] rounded-full bg-[#F5C63B]/10 blur-[130px]" />

    <div
      className="absolute inset-0 opacity-[0.045]"
      style={{
        backgroundImage:
          "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    />

    <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#071A2B] via-[#071A2B]/70 to-transparent" />
  </div>

  <div className="relative z-10 mx-auto flex min-h-[650px] max-w-7xl items-center px-5 pb-32 pt-32 sm:px-8 lg:px-10">
    <div className="w-full">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{
          duration: 0.7,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="max-w-5xl"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="mb-7 flex items-center gap-3"
        >
          <span className="h-[2px] w-10 bg-[#F5C63B]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5C63B] sm:text-[11px]">
            CAD Drafting • Estimation  • Solar  • Matterport
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
className="min-h-[2.82em] max-w-4xl text-[clamp(2.3rem,4.8vw,4.7rem)] font-black leading-[0.94] tracking-[-0.06em] text-white sm:min-h-[1.88em] lg:min-h-[1.88em]"        >
          {typedText}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="ml-1 inline-block h-[0.78em] w-[3px] translate-y-[0.04em] rounded-full bg-[#F5C63B] align-middle"
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.42,
          }}
          className="mt-7 max-w-2xl text-[15px] leading-7 text-white/70 sm:text-[17px] sm:leading-8"
        >
          Professional 2D & 3D CAD drafting, construction estimating, solar design, and Matterport-to-AutoCAD floor plans for contractors, architects, engineers, developers, and property professionals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.55,
          }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link href="#contact">
            <motion.div
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center justify-center gap-3 rounded-full bg-[#F5C63B] px-7 py-4 text-sm font-bold text-[#071A2B] shadow-[0_15px_40px_rgba(245,198,59,0.22)] transition-all duration-300 hover:bg-white"
            >
              Get a Free Quote

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#071A2B]/10 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </motion.div>
          </Link>

          <Link href="/services">
            <motion.div
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-[#F5C63B] hover:bg-[#F5C63B] hover:text-[#071A2B]"
            >
              Explore Services

              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} />
              </span>
            </motion.div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.7,
          }}
          className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-white/55"
        >
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C63B]/15">
              <Check size={11} className="text-[#F5C63B]" />
            </span>
           2D & 3D CAD Drafting
          </span>

          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C63B]/15">
              <Check size={11} className="text-[#F5C63B]" />
            </span>
            Solar Design
          </span>

          <span className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F5C63B]/15">
              <Check size={11} className="text-[#F5C63B]" />
            </span>
            Matterport to CAD
          </span>
        </motion.div>
      </motion.div>
    </div>
  </div>

 <div className="relative z-20 -mt-20 md:absolute md:bottom-[-88px] md:left-0 md:right-0 md:mt-0">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.title}
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.65,
                delay: 0.8 + index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="group rounded-[20px] border border-slate-200 bg-white px-5 py-5 shadow-[0_18px_45px_rgba(7,26,43,0.12)] transition-shadow duration-300 hover:shadow-[0_24px_55px_rgba(7,26,43,0.16)] sm:px-6 sm:py-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5C63B]/15 transition-all duration-300 group-hover:bg-[#F5C63B]">
                  <Icon
                    size={22}
                    strokeWidth={2.2}
                    className="text-[#F5C63B] transition-colors duration-300 group-hover:text-[#071A2B]"
                  />
                </div>

                <div className="min-w-0 text-left">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="text-[25px] font-black leading-none tracking-tight text-[#071A2B]">
                      {stat.value}
                    </span>

                    <span className="text-sm font-bold text-[#F5C63B]">
                      {stat.title}
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] leading-4 text-slate-400">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </div>
</section>


);
}