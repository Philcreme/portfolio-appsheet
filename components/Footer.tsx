"use client";

import Link from "next/link";
import { Zap, ExternalLink, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#222228] bg-[#0B0B0C]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                AutoFlow<span className="text-gradient-blue">Dev</span>
              </span>
            </Link>
            <p className="text-[#8888A0] text-sm leading-relaxed max-w-xs">
              Building scalable automation systems and AppSheet solutions that eliminate manual work and drive real business results.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
              { icon: <ExternalLink size={16} />, href: "#", label: "GitHub" },
              { icon: <ExternalLink size={16} />, href: "#", label: "LinkedIn" },
              { icon: <ExternalLink size={16} />, href: "#", label: "X" },
              { icon: <Mail size={16} />, href: "mailto:hello@autoflowdev.com", label: "Email" },
            ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-[#16161A] border border-[#222228] flex items-center justify-center text-[#8888A0] hover:text-white hover:border-[#3B82F6] hover:bg-[#1C1C22] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/projects", label: "Projects" },
                { href: "/case-studies", label: "Case Studies" },
                { href: "/about", label: "About" },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="text-[#8888A0] hover:text-white text-sm transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">Services</h4>
            <div className="flex flex-col gap-2 text-[#8888A0] text-sm">
              <span>AppSheet Development</span>
              <span>Workflow Automation</span>
              <span>Data Systems</span>
              <span>Process Consulting</span>
              <span>Google Workspace</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#222228] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#55556A] text-sm">© 2025 AutoFlowDev. All rights reserved.</p>
          <p className="text-[#55556A] text-sm">Built with AppSheet expertise & automation-first thinking.</p>
        </div>
      </div>
    </footer>
  );
}
