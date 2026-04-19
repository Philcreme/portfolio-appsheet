"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Calendar, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

const services = [
  "AppSheet Development",
  "Workflow Automation",
  "Data Systems & Dashboards",
  "Process Consulting",
  "Google Workspace Integration",
  "Other",
];

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", service: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24">
      {/* Header */}
      <section className="py-16 px-6 border-b border-[#222228]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Get in Touch</div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
              Let&apos;s talk <span className="text-gradient-blue">systems</span>
            </h1>
            <p className="text-[#8888A0] text-lg max-w-xl">
              Tell me about your workflows. I&apos;ll tell you what&apos;s possible. No fluff, no sales pitch — just a real conversation about what automation can do for your team.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-12">
          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:col-span-2 space-y-6">
            {/* Contact info */}
            <div className="space-y-4">
              {[
                { icon: <Mail size={16} />, label: "Email", value: "hello@autoflowdev.com" },
                { icon: <MapPin size={16} />, label: "Location", value: "Nairobi, Kenya · Remote" },
                { icon: <Clock size={16} />, label: "Response time", value: "Within 24 hours" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl bg-[#16161A] border border-[#222228]">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-[#55556A] text-xs mb-0.5">{item.label}</div>
                    <div className="text-white text-sm font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Calendar booking */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600/15 to-emerald-600/10 border border-[#2E2E38]">
              <Calendar size={24} className="text-blue-400 mb-3" />
              <h3 className="font-display font-bold text-white text-lg mb-2">Prefer a direct call?</h3>
              <p className="text-[#8888A0] text-sm mb-4">Book a free 30-minute discovery call. No commitment required.</p>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold text-sm hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                Schedule via Calendly →
              </button>
              <p className="text-[#55556A] text-xs mt-3 text-center">Calendly integration — connect your calendar link</p>
            </div>

            {/* FAQ */}
            <div className="p-6 rounded-2xl bg-[#16161A] border border-[#222228]">
              <h4 className="font-display font-bold text-white mb-4">Common questions</h4>
              <div className="space-y-4">
                {[
                  { q: "How long does a project take?", a: "Typically 2–6 weeks depending on scope. Simple apps in 2 weeks, complex systems in 4–8." },
                  { q: "Do you offer ongoing support?", a: "Yes — monthly retainer packages available for maintenance and iteration." },
                ].map((faq) => (
                  <div key={faq.q}>
                    <div className="text-white text-sm font-medium mb-1">{faq.q}</div>
                    <div className="text-[#8888A0] text-xs leading-relaxed">{faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="md:col-span-3">
            {submitted ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center py-20">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={36} className="text-emerald-400" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white mb-3">Message sent!</h3>
                  <p className="text-[#8888A0] max-w-sm mx-auto">I&apos;ll review your project details and get back to you within 24 hours.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#8888A0] text-xs uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Wanjiku"
                      className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-[#222228] text-white placeholder-[#55556A] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8888A0] text-xs uppercase tracking-wider mb-2">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-[#222228] text-white placeholder-[#55556A] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#8888A0] text-xs uppercase tracking-wider mb-2">Service Needed</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, service: s })}
                        className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                          form.service === s
                            ? "bg-blue-500 text-white"
                            : "bg-[#16161A] border border-[#222228] text-[#8888A0] hover:text-white hover:border-[#2E2E38]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[#8888A0] text-xs uppercase tracking-wider mb-2">Budget Range</label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-[#222228] text-white text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
                  >
                    <option value="">Select a range</option>
                    <option>Under $1,000</option>
                    <option>$1,000 – $3,000</option>
                    <option>$3,000 – $7,000</option>
                    <option>$7,000 – $15,000</option>
                    <option>$15,000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#8888A0] text-xs uppercase tracking-wider mb-2">Project Description *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your current workflows, what's broken or manual, and what outcomes you're hoping to achieve..."
                    className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-[#222228] text-white placeholder-[#55556A] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02] transition-all duration-300"
                >
                  <Send size={16} />
                  Send Message
                </button>

                <p className="text-[#55556A] text-xs text-center">
                  No spam, no newsletter. I&apos;ll only reach out about your project.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
