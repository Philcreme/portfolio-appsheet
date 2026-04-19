"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  metrics?: string[];
  color: string;
  industry: string;
  useCase: string;
}

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col p-6 rounded-2xl bg-[#16161A] border border-[#222228] hover:border-[#2E2E38] transition-all duration-300 overflow-hidden"
    >
      {/* Hover glow */}
      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
        project.color === "blue"
          ? "bg-gradient-to-br from-blue-500/6 via-transparent to-transparent"
          : "bg-gradient-to-br from-emerald-500/6 via-transparent to-transparent"
      }`} />

      {/* Top accent line */}
      <div className={`absolute top-0 left-6 right-6 h-px ${
        project.color === "blue"
          ? "bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
          : "bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"
      } opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
              project.color === "blue"
                ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
            }`}
          >
            {tag}
          </span>
        ))}
        {project.tags.length > 3 && (
          <span className="px-2.5 py-1 rounded-lg text-xs text-[#55556A] bg-[#222228]">
            +{project.tags.length - 3}
          </span>
        )}
      </div>

      <h3 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-white transition-colors">
        {project.title}
      </h3>
      <p className="text-[#8888A0] text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

      {/* Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="mb-4 p-3 rounded-xl bg-[#111114] border border-[#222228]">
          <div className="flex items-center gap-1.5 text-[#55556A] text-xs mb-2">
            <TrendingUp size={12} />
            Key Results
          </div>
          <ul className="space-y-1">
            {project.metrics.slice(0, 2).map((m) => (
              <li key={m} className="text-xs text-[#8888A0] flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">✓</span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link
        href={`/projects/${project.id}`}
        className={`flex items-center gap-2 text-sm font-semibold ${
          project.color === "blue" ? "text-blue-400 hover:text-blue-300" : "text-emerald-400 hover:text-emerald-300"
        } transition-colors group/link`}
      >
        View Case Study
        <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform duration-200" />
      </Link>
    </motion.div>
  );
}
