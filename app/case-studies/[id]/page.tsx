import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, TrendingUp, Layers, Target, Cpu } from "lucide-react";
import { projects } from "@/lib/data";

interface Props { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));
  if (!project) return { title: "Not Found" };
  return { title: project.title, description: project.description };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((p) => p.id === Number(id));
  if (!project) notFound();

  const architectureSteps = [
    "Data model design in Google Sheets with normalized tables",
    "AppSheet app creation with custom views and workflows",
    "Business logic via automation rules and Apps Script triggers",
    "Integration layer: webhook endpoints + Make.com scenarios",
    "User role management and permission configuration",
    "Testing, UAT, and iterative refinement with stakeholders",
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24">
      {/* Header */}
      <section className="py-12 px-6 border-b border-[#222228]">
        <div className="max-w-4xl mx-auto">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-[#8888A0] hover:text-white text-sm mb-8 transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Case Studies
          </Link>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag) => (
              <span key={tag} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                project.color === "blue"
                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              }`}>{tag}</span>
            ))}
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{project.title}</h1>
          <p className="text-[#8888A0] text-lg leading-relaxed">{project.description}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {/* Overview */}
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: <Target size={18} />, label: "Problem", content: project.problem || project.description, color: "red" },
            { icon: <Layers size={18} />, label: "Solution", content: project.solution || "Custom AppSheet solution with automated workflows.", color: "blue" },
            { icon: <TrendingUp size={18} />, label: "Outcome", content: project.metrics?.join(" · ") || "Measurable efficiency gains across the team.", color: "emerald" },
          ].map((card) => (
            <div key={card.label} className="p-6 rounded-2xl bg-[#16161A] border border-[#222228]">
              <div className={`flex items-center gap-2 text-sm font-semibold mb-3 ${
                card.color === "blue" ? "text-blue-400" : card.color === "emerald" ? "text-emerald-400" : "text-red-400"
              }`}>
                {card.icon}
                {card.label}
              </div>
              <p className="text-[#8888A0] text-sm leading-relaxed">{card.content}</p>
            </div>
          ))}
        </div>

        {/* Architecture */}
        <div>
          <div className="flex items-center gap-2 text-[#8888A0] text-xs uppercase tracking-widest mb-6">
            <Cpu size={14} />
            Architecture & Implementation
          </div>
          <div className="space-y-3">
            {architectureSteps.map((step, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-[#16161A] border border-[#222228]">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                  project.color === "blue" ? "bg-blue-500/15 text-blue-400" : "bg-emerald-500/15 text-emerald-400"
                }`}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-[#8888A0] text-sm leading-relaxed pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        {project.metrics && (
          <div>
            <div className="flex items-center gap-2 text-[#8888A0] text-xs uppercase tracking-widest mb-6">
              <TrendingUp size={14} />
              Key Results
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {project.metrics.map((m) => (
                <div key={m} className="flex items-center gap-3 p-4 rounded-xl bg-[#16161A] border border-[#222228]">
                  <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                  <span className="text-white font-medium">{m}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-blue-600/15 via-[#16161A] to-emerald-600/15 border border-[#2E2E38] p-10 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-3">Want a similar solution?</h3>
          <p className="text-[#8888A0] mb-6">Let&apos;s discuss your workflows and design a system that delivers real results.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
            Start a Conversation
          </Link>
        </div>
      </div>
    </div>
  );
}
