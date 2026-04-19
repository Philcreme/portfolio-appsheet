import { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description: "AppSheet developer and automation consultant with 5+ years experience transforming business operations.",
};

export default function AboutPage() {
  return <AboutClient />;
}
