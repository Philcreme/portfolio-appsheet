"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-[#111114]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-[#16161A] to-emerald-600/20" />
          <div className="absolute inset-0 grid-pattern opacity-40" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="relative z-10 p-12 md:p-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#8888A0] text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to new engagements
            </div>

            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Ready to automate<br />
              <span className="text-gradient-mixed">your workflows?</span>
            </h2>

            <p className="text-[#8888A0] text-lg max-w-xl mx-auto mb-10">
              Let&apos;s discuss your bottlenecks and build a system that frees your team to focus on what matters.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300"
              >
                <Calendar size={18} />
                Book a Free Call
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="mailto:hello@autoflowdev.com"
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Mail size={18} />
                Send a Message
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
