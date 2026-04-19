"use client";

import { motion } from "framer-motion";

const stackItems = [
  { name: "AppSheet", desc: "Primary Platform", icon: "📱", color: "blue" },
  { name: "Google Sheets", desc: "Data Backend", icon: "📊", color: "emerald" },
  { name: "Apps Script", desc: "Automation Logic", icon: "⚡", color: "blue" },
  { name: "Make.com", desc: "Integration Engine", icon: "🔗", color: "emerald" },
  { name: "Zapier", desc: "Workflow Bridge", icon: "🔄", color: "blue" },
  { name: "n8n", desc: "Self-hosted Flows", icon: "🌊", color: "emerald" },
  { name: "Google Workspace", desc: "Ecosystem", icon: "🏢", color: "blue" },
  { name: "REST APIs", desc: "Integrations", icon: "🔌", color: "emerald" },
];

export default function TechStack() {
  return (
    <section className="py-24 px-6 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Tech Stack</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            The tools behind the <span className="text-gradient-blue">magic</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stackItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`group p-5 rounded-2xl bg-[#16161A] border border-[#222228] hover:border-[#2E2E38] cursor-default transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${
                item.color === "blue"
                  ? "bg-blue-500/10 border border-blue-500/20"
                  : "bg-emerald-500/10 border border-emerald-500/20"
              }`}>
                {item.icon}
              </div>
              <div className="font-display font-semibold text-white text-sm">{item.name}</div>
              <div className="text-[#55556A] text-xs mt-0.5">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
