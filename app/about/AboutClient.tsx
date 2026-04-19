"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { skills } from "@/lib/data";
import { ArrowRight, MapPin, Briefcase, GraduationCap, Zap } from "lucide-react";

const timeline = [
  {
    year: "2019",
    title: "SEO & Digital Marketing Analyst",
    desc: "Worked in digital marketing, obsessively tracking campaign data and building spreadsheet-based reporting systems that nobody else wanted to maintain.",
    icon: "📊",
  },
  {
    year: "2021",
    title: "Discovered No-Code Automation",
    desc: "Built my first AppSheet app to automate a client's lead tracking process. Replaced 10 hours/week of manual work. Got completely hooked.",
    icon: "💡",
  },
  {
    year: "2022",
    title: "Freelance Automation Consultant",
    desc: "Transitioned full-time into automation consulting. First 12 months: 15 clients, 8 industries, $200K+ in measurable client savings.",
    icon: "🚀",
  },
  {
    year: "2024",
    title: "Systems Architect",
    desc: "Expanded beyond AppSheet into full automation ecosystems: Make.com, n8n, API integrations. Now build end-to-end operations infrastructure.",
    icon: "🏗️",
  },
];

const categoryColors: Record<string, string> = {
  platform: "blue",
  data: "emerald",
  dev: "blue",
  automation: "emerald",
};

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24">
      {/* Hero */}
      <section className="py-20 px-6 border-b border-[#222228]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-5">About</div>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                I build systems<br />that <span className="text-gradient-mixed">work for you</span>
              </h1>
              <p className="text-[#8888A0] text-lg leading-relaxed mb-6">
                I&apos;m an AppSheet developer and automation consultant based in Nairobi, Kenya. I specialize in turning chaotic, manual business processes into elegant, automated systems that save time and eliminate errors.
              </p>
              <p className="text-[#8888A0] leading-relaxed mb-8">
                My background in SEO and data analysis means I think in systems and feedback loops — not just features. Every solution I build is designed around one question: <em className="text-white not-italic font-medium">what outcome does this need to drive?</em>
              </p>
              <div className="flex items-center gap-2 text-[#55556A] text-sm">
                <MapPin size={14} />
                Nairobi, Kenya · Remote worldwide
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="relative">
                <div className="w-full aspect-square max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-blue-500/20 to-emerald-500/20 border border-[#2E2E38] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 grid-pattern opacity-30" />
                  <div className="relative z-10 text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-4xl mx-auto mb-5">
                      <Zap size={40} className="text-white" />
                    </div>
                    <div className="font-display text-2xl font-bold text-white mb-1">Alex Mwangi</div>
                    <div className="text-[#8888A0] text-sm">AppSheet Dev & Automation Consultant</div>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-emerald-400 text-xs font-medium">Available for projects</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6 bg-[#111114]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-5">Core Philosophy</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Technology should <span className="text-gradient-blue">disappear</span>
            </h2>
            <p className="text-[#8888A0] text-lg leading-relaxed">
              The best automation is invisible. Your team shouldn&apos;t think about the tools — they should just notice that work flows faster, errors disappear, and they have more time for the things that matter. I build systems that get out of the way.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 mt-16">
            {[
              { icon: "🎯", title: "Outcome-first", desc: "Every feature must trace back to a business result. I don't build for complexity." },
              { icon: "📐", title: "Design before build", desc: "I map data models and workflows before touching AppSheet. Avoids costly rework." },
              { icon: "🔄", title: "Iterative delivery", desc: "Working software in your hands within 2 weeks. Feedback loops built into the process." },
            ].map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-[#16161A] border border-[#222228]">
                <div className="text-3xl mb-4">{card.icon}</div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{card.title}</h3>
                <p className="text-[#8888A0] text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20 px-6 bg-[#0B0B0C]">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Journey</div>
            <h2 className="font-display text-4xl font-bold text-white">The path to <span className="text-gradient-emerald">automation</span></h2>
          </motion.div>

          <div className="relative pl-8 border-l border-[#222228] space-y-10">
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative">
                <div className="absolute -left-[2.35rem] w-5 h-5 rounded-full bg-[#16161A] border-2 border-[#2E2E38] flex items-center justify-center text-xs">
                  {item.icon}
                </div>
                <div className="font-display text-xs font-bold text-blue-400 mb-1">{item.year}</div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-[#8888A0] text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-6 bg-[#111114]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Expertise</div>
            <h2 className="font-display text-4xl font-bold text-white">Skills & <span className="text-gradient-blue">Proficiency</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {skills.map((skill, i) => (
              <motion.div key={skill.name} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl bg-[#16161A] border border-[#222228]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-white text-sm">{skill.name}</span>
                  <span className={`text-xs font-bold ${categoryColors[skill.category] === "blue" ? "text-blue-400" : "text-emerald-400"}`}>{skill.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#222228] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                    className={`h-full rounded-full ${categoryColors[skill.category] === "blue"
                      ? "bg-gradient-to-r from-blue-600 to-blue-400"
                      : "bg-gradient-to-r from-emerald-600 to-emerald-400"}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[#0B0B0C] text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display text-4xl font-bold text-white mb-4">Let&apos;s build something great</h2>
          <p className="text-[#8888A0] mb-8 max-w-md mx-auto">Ready to transform your workflows? Let&apos;s talk about what&apos;s possible.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
