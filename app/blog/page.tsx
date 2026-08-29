"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  Clock3,
  Mail,
  Check,
} from "lucide-react";

const categories = [
  "All",
  "Construction Estimation",
  "Solar",
  "Architecture",
  "CAD & 2D Plans",
];

const posts = [
  {
    id: 1,
    category: "Construction Estimation",
    title: "Why Accurate Construction Estimating Matters Before You Bid",
    excerpt:
      "Learn how detailed quantity takeoffs and accurate cost estimating can help contractors reduce risk and make stronger bids.",
    date: "Aug 08, 2026",
    readTime: "6 min read",
    image: "/hero-estimating-4.jpg",
    featured: true,
  },
  {
    id: 2,
    category: "Solar",
    title: "Understanding Solar Estimation Before Starting a Project",
    excerpt:
      "A practical look at the information required to prepare reliable solar estimates and project-ready documentation.",
    date: "Aug 04, 2026",
    readTime: "5 min read",
    image: "/hero-estimating-2.jpg",
  },
  {
    id: 3,
    category: "Architecture",
    title: "From Concept to Construction-Ready Architectural Plans",
    excerpt:
      "Explore the key elements that turn an architectural concept into clear and usable project documentation.",
    date: "Jul 30, 2026",
    readTime: "7 min read",
    image: "/hero-estimating-1.jpg",
  },
  {
    id: 4,
    category: "CAD & 2D Plans",
    title: "How Matterport Data Can Become Accurate 2D Floor Plans",
    excerpt:
      "Discover how captured property data can be transformed into organized and detailed 2D drawings.",
    date: "Jul 25, 2026",
    readTime: "5 min read",
    image: "/hero-estimating-3.jpg",
  },
  {
    id: 5,
    category: "Construction Estimation",
    title: "Common Takeoff Mistakes That Can Affect Your Project Bid",
    excerpt:
      "Small quantity errors can create major cost differences. Here are common takeoff issues contractors should watch for.",
    date: "Jul 20, 2026",
    readTime: "6 min read",
    image: "/hero-estimating-4.jpg",
  },
  {
    id: 6,
    category: "Solar",
    title: "What Makes a Solar Estimate Project-Ready?",
    excerpt:
      "A strong solar estimate combines accurate measurements, system information, documentation, and clear reporting.",
    date: "Jul 16, 2026",
    readTime: "4 min read",
    image: "/hero-estimating-2.jpg",
  },
  {
    id: 7,
    category: "Architecture",
    title: "The Role of Detailed Plans in Better Project Coordination",
    excerpt:
      "Clear architectural documentation can improve communication between designers, contractors, and project teams.",
    date: "Jul 11, 2026",
    readTime: "5 min read",
    image: "/hero-estimating-1.jpg",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const featuredPost = posts.find((post) => post.featured);

  return (
    <main className="min-h-screen bg-white text-[#071A2B]">
      <section className="relative overflow-hidden bg-[#071A2B]">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#F5C63B]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-4xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F5C63B]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F5C63B] sm:text-[11px]">
                ScopeVolt Insights
              </span>
            </div>

            <h1 className="text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.9] tracking-[-0.065em] text-white">
              Blog &
              <br />
              <span className="text-[#F5C63B]">Insights.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-[15px] leading-7 text-white/65 sm:text-[17px] sm:leading-8">
              Practical insights, industry knowledge, and project guidance
              across construction estimation, solar, architecture, and CAD
              services.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#F5C63B] text-[#071A2B] shadow-[0_8px_25px_rgba(245,198,59,0.2)]"
                    : "border border-slate-200 bg-white text-slate-500 hover:border-[#F5C63B] hover:text-[#071A2B]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeCategory === "All" && featuredPost && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group grid overflow-hidden rounded-[28px] border border-slate-200 bg-[#071A2B] shadow-[0_25px_70px_rgba(7,26,43,0.12)] lg:grid-cols-2"
          >
            <div
              className="min-h-[320px] bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03] lg:min-h-[470px]"
              style={{
                backgroundImage: `url('${featuredPost.image}')`,
              }}
            />

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <div className="mb-5 flex items-center gap-3">
                <span className="rounded-full bg-[#F5C63B] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-[#071A2B]">
                  Featured Insight
                </span>

                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
                  {featuredPost.category}
                </span>
              </div>

              <h2 className="text-3xl font-black leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                {featuredPost.title}
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/55">
                {featuredPost.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-[11px] font-medium text-white/40">
                <span className="flex items-center gap-2">
                  <CalendarDays size={14} />
                  {featuredPost.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={14} />
                  {featuredPost.readTime}
                </span>
              </div>

              <Link
                href={`/blog/${featuredPost.id}`}
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#F5C63B] px-6 py-3.5 text-xs font-bold text-[#071A2B] transition-all duration-300 hover:bg-white"
              >
                Read Article
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <div className="mb-10 flex items-end justify-between gap-5">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#F5C63B]"
            >
              Latest Knowledge
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-2 text-3xl font-black tracking-[-0.04em] text-[#071A2B] sm:text-4xl"
            >
              Explore our insights
            </motion.h2>
          </div>

          <div className="hidden items-center gap-2 text-xs font-bold text-slate-400 sm:flex">
            {filteredPosts.length} Articles
          </div>
        </div>

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredPosts
            .filter((post) => !(activeCategory === "All" && post.featured))
            .map((post, index) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_12px_35px_rgba(7,26,43,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(7,26,43,0.12)]"
              >
                <Link href={`/blog/${post.id}`}>
                  <div className="relative h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{
                        backgroundImage: `url('${post.image}')`,
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A2B]/60 via-transparent to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#071A2B] backdrop-blur-sm">
                      {post.category}
                    </span>

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] font-medium text-white/80">
                      <Clock3 size={13} />
                      {post.readTime}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[10px] font-medium text-slate-400">
                      <CalendarDays size={13} />
                      {post.date}
                    </div>

                    <h3 className="mt-3 text-xl font-black leading-tight tracking-[-0.025em] text-[#071A2B] transition-colors duration-300 group-hover:text-[#1769FF]">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="text-xs font-bold text-[#071A2B]">
                        Read Article
                      </span>

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5C63B]/15 transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#F5C63B]">
                        <ArrowUpRight
                          size={15}
                          className="text-[#071A2B]"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[28px] bg-[#071A2B] px-7 py-12 sm:px-12 lg:px-16 lg:py-14"
        >
          <div className="absolute -right-20 -top-28 h-[350px] w-[350px] rounded-full bg-[#F5C63B]/10 blur-[100px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F5C63B]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C63B]">
                  Stay Informed
                </span>
              </div>

              <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Get practical insights delivered to your inbox.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/50">
                Stay up to date with estimating tips, solar insights,
                architectural guidance, and CAD knowledge from ScopeVolt.
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-[10px] font-medium text-white/40">
                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#F5C63B]" />
                  Industry insights
                </span>

                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#F5C63B]" />
                  Project tips
                </span>

                <span className="flex items-center gap-2">
                  <Check size={13} className="text-[#F5C63B]" />
                  No spam
                </span>
              </div>
            </div>

            <div className="w-full lg:w-[400px]">
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  />

                  <input
                    type="email"
                    placeholder="Your email address"
                    className="h-14 w-full rounded-full border border-white/10 bg-white/5 pl-11 pr-5 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-[#F5C63B]/50 focus:bg-white/10"
                  />
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#F5C63B] px-6 text-xs font-bold text-[#071A2B] transition-colors duration-300 hover:bg-white"
                >
                  Subscribe
                  <ArrowRight size={15} />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}