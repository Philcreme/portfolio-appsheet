import { Metadata } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import CaseStudyList from "./CaseStudyList";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Deep dives into AppSheet and automation projects — problems, solutions, architectures, and results.",
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24">
      <section className="py-16 px-6 border-b border-[#222228]">
        <div className="max-w-7xl mx-auto">
          <div className="inline-block px-3 py-1 rounded-full bg-[#16161A] border border-[#2E2E38] text-[#8888A0] text-xs uppercase tracking-widest mb-4">Deep Dives</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            Case <span className="text-gradient-emerald">Studies</span>
          </h1>
          <p className="text-[#8888A0] text-lg max-w-xl">
            The full story behind the results: problem, solution, architecture, and measurable impact.
          </p>
        </div>
      </section>

      <CaseStudyList studies={caseStudies} />
    </div>
  );
}
