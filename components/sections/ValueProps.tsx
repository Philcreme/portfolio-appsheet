"use client";

import { motion } from "framer-motion";
import { valueProps } from "@/lib/data";

export default function ValueProps() {
  return (
    <section className="py-24 px-6 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">What I Do</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Systems thinking meets{" "}
            <span className="text-gradient-blue">execution</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {valueProps.map((prop, i) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative p-6 rounded-2xl bg-[#16161A] border border-[#222228] hover:border-[#2E2E38] transition-all duration-300"
            >
              <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                prop.color === "blue"
                  ? "bg-gradient-to-br from-blue-500/5 to-transparent"
                  : "bg-gradient-to-br from-emerald-500/5 to-transparent"
              }`} />
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 ${
                prop.color === "blue"
                  ? "bg-blue-500/10 border border-blue-500/20"
                  : "bg-emerald-500/10 border border-emerald-500/20"
              }`}>
                {prop.icon}
              </div>
              <h3 className="font-display font-semibold text-white text-lg mb-2">{prop.title}</h3>
              <p className="text-[#8888A0] text-sm leading-relaxed">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
