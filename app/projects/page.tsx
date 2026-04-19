"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

const industries = ["all", "utilities", "manufacturing", "hr", "real-estate", "education", "healthcare"];
const useCases = ["all", "field-ops", "inventory", "crm", "hr", "education", "healthcare"];

const labelMap: Record<string, string> = {
  all: "All",
  "utilities": "Utilities",
  "manufacturing": "Manufacturing",
  "hr": "HR & People",
  "real-estate": "Real Estate",
  "education": "Education",
  "healthcare": "Healthcare",
  "field-ops": "Field Operations",
  "inventory": "Inventory",
  "crm": "CRM",
};

export default function ProjectsPage() {
  const [industry, setIndustry] = useState("all");
  const [useCase, setUseCase] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = projects.filter((p) => {
    const matchIndustry = industry === "all" || p.industry === industry;
    const matchUseCase = useCase === "all" || p.useCase === useCase;
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchIndustry && matchUseCase && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24">
      {/* Header */}
      <section className="py-16 px-6 border-b border-[#222228]">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Portfolio</div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
              All <span className="text-gradient-blue">Projects</span>
            </h1>
            <p className="text-[#8888A0] text-lg max-w-xl">
              A complete overview of AppSheet applications and automation systems delivered across industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 border-b border-[#222228] bg-[#0B0B0C] sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#55556A]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#16161A] border border-[#222228] text-white placeholder-[#55556A] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
            />
          </div>

          {/* Industry filter */}
          <div className="flex flex-wrap gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setIndustry(ind)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  industry === ind
                    ? "bg-blue-500 text-white"
                    : "bg-[#16161A] border border-[#222228] text-[#8888A0] hover:text-white hover:border-[#2E2E38]"
                }`}
              >
                {labelMap[ind] || ind}
              </button>
            ))}
          </div>

          {/* Use case filter */}
          <div className="flex flex-wrap gap-2">
            {useCases.map((uc) => (
              <button
                key={uc}
                onClick={() => setUseCase(uc)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  useCase === uc
                    ? "bg-emerald-500 text-white"
                    : "bg-[#16161A] border border-[#222228] text-[#8888A0] hover:text-white hover:border-[#2E2E38]"
                }`}
              >
                {labelMap[uc] || uc}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-[#55556A]">
              <div className="text-4xl mb-4">🔍</div>
              <p>No projects match your filters.</p>
            </div>
          ) : (
            <>
              <p className="text-[#55556A] text-sm mb-8">{filtered.length} project{filtered.length !== 1 ? "s" : ""} found</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
