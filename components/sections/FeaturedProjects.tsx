"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="py-24 px-6 bg-[#111114]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Portfolio</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
              Featured <span className="text-gradient-emerald">Projects</span>
            </h2>
            <p className="text-[#8888A0] mt-3 max-w-md">
              Real solutions for real businesses. Every project backed by measurable outcomes.
            </p>
          </div>
          <Link
            href="/projects"
            className="flex items-center gap-2 text-[#8888A0] hover:text-white text-sm font-medium transition-colors group shrink-0"
          >
            View all projects
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
