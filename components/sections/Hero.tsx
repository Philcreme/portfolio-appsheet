"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-blue-500/8 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-emerald-500/8 blur-[100px] pointer-events-none" />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-2 h-2 rounded-full bg-blue-400 animate-pulse opacity-60" />
      <div className="absolute top-40 left-20 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse opacity-40" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-32 right-32 w-1 h-1 rounded-full bg-blue-300 animate-pulse opacity-50" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16161A] border border-[#2E2E38] text-sm text-[#8888A0] mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for new projects · Nairobi, Kenya
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-800 text-white leading-[0.95] tracking-tight mb-6"
        >
          Transform Manual
          <br />
          <span className="text-gradient-mixed">Workflows</span> into
          <br />
          Scalable Systems
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-2xl mx-auto text-[#8888A0] text-lg md:text-xl leading-relaxed mb-10"
        >
          I build custom AppSheet applications and end-to-end automation systems that eliminate
          bottlenecks, eliminate repetitive work, and give your team back hours every day.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/projects"
            className="group flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
          >
            View Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="/contact"
            className="group flex items-center gap-2 px-7 py-4 rounded-xl bg-[#16161A] border border-[#2E2E38] text-white font-semibold hover:border-[#3B82F6] hover:bg-[#1C1C22] transition-all duration-300"
          >
            <Calendar size={18} />
            Book a Call
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { value: "40+", label: "Projects Delivered" },
            { value: "500+", label: "Hours Automated/Month" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "5yrs", label: "AppSheet Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-[#55556A] text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#55556A] animate-float"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
