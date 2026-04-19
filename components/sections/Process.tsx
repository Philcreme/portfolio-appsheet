"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section className="py-24 px-6 bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">My Process</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            From chaos to <span className="text-gradient-blue">clarity</span>
          </h2>
          <p className="text-[#8888A0] mt-3 max-w-lg mx-auto">
            A battle-tested 4-step framework that delivers working systems on time and on budget.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#222228] via-[#2E2E38] to-[#222228]" />
          <div className="hidden md:block absolute top-12 left-[12.5%] w-0 h-px bg-gradient-to-r from-blue-500 to-emerald-500 animate-[expand_2s_ease-out_1s_forwards]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step indicator */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-[#16161A] border border-[#2E2E38] flex flex-col items-center justify-center gap-1 relative z-10 hover:border-blue-500/40 hover:bg-[#1C1C22] transition-all duration-300">
                    <span className="text-2xl">{step.icon}</span>
                    <span className="font-display text-xs font-bold text-[#55556A]">{step.step}</span>
                  </div>
                  {/* Dot on line */}
                  <div className="hidden md:block absolute -bottom-[1.5rem] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500 border-2 border-[#0B0B0C]" />
                </div>

                <h3 className="font-display font-bold text-white text-xl mb-2">{step.title}</h3>
                <p className="text-[#8888A0] text-sm leading-relaxed">{step.description}</p>

                {/* Arrow (mobile) */}
                {i < processSteps.length - 1 && (
                  <div className="md:hidden mt-4 text-[#2E2E38]">↓</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
