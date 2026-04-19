import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "AutoFlowDev | AppSheet Developer & Automation Consultant",
    template: "%s | AutoFlowDev",
  },
  description:
    "I build custom AppSheet applications and automation systems that eliminate manual workflows and drive measurable business results. Based in Nairobi, Kenya.",
  keywords: ["AppSheet developer", "automation consultant", "workflow automation", "Google Workspace", "no-code development", "process automation"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://autoflowdev.com",
    siteName: "AutoFlowDev",
    title: "AutoFlowDev | AppSheet Developer & Automation Consultant",
    description: "Transform manual workflows into scalable automation systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoFlowDev | AppSheet Developer & Automation Consultant",
    description: "Transform manual workflows into scalable automation systems.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
