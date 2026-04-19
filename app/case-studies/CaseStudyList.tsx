"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, TrendingUp, Layers, Target } from "lucide-react";

interface Study {
  id: number;
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  tags: string[];
  metrics?: string[];
  color: string;
}

export default function CaseStudyList({ studies }: { studies: Study[] }) {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {studies.map((study, i) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-3xl bg-[#16161A] border border-[#222228] hover:border-[#2E2E38] overflow-hidden transition-all duration-300"
          >
            {/* Accent bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${study.color === "blue" ? "bg-gradient-to-b from-blue-500 to-blue-600" : "bg-gradient-to-b from-emerald-500 to-emerald-600"}`} />

            <div className="p-8 md:p-10 pl-10 md:pl-12">
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {study.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                    study.color === "blue"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  }`}>{tag}</span>
                ))}
              </div>

              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">{study.title}</h2>
              <p className="text-[#8888A0] text-base leading-relaxed mb-8 max-w-2xl">{study.description}</p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {study.problem && (
                  <div className="p-4 rounded-2xl bg-[#111114] border border-[#222228]">
                    <div className="flex items-center gap-2 text-[#55556A] text-xs uppercase tracking-wider mb-2">
                      <Target size={12} /> Problem
                    </div>
                    <p className="text-[#8888A0] text-sm leading-relaxed">{study.problem}</p>
                  </div>
                )}
                {study.solution && (
                  <div className="p-4 rounded-2xl bg-[#111114] border border-[#222228]">
                    <div className="flex items-center gap-2 text-[#55556A] text-xs uppercase tracking-wider mb-2">
                      <Layers size={12} /> Solution
                    </div>
                    <p className="text-[#8888A0] text-sm leading-relaxed">{study.solution}</p>
                  </div>
                )}
                {study.metrics && study.metrics.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#111114] border border-[#222228]">
                    <div className="flex items-center gap-2 text-[#55556A] text-xs uppercase tracking-wider mb-2">
                      <TrendingUp size={12} /> Results
                    </div>
                    <ul className="space-y-1.5">
                      {study.metrics.map((m) => (
                        <li key={m} className="flex items-start gap-2 text-sm text-[#8888A0]">
                          <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <Link
                href={`/case-studies/${study.id}`}
                className={`inline-flex items-center gap-2 text-sm font-semibold ${
                  study.color === "blue" ? "text-blue-400 hover:text-blue-300" : "text-emerald-400 hover:text-emerald-300"
                } transition-colors group/link`}
              >
                Read Full Case Study
                <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
