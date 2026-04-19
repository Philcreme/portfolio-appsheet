import Hero from "@/components/sections/Hero";
import ValueProps from "@/components/sections/ValueProps";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import TechStack from "@/components/sections/TechStack";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProps />
      <FeaturedProjects />
      <Process />
      <Testimonials />
      <TechStack />
      <CTA />
    </>
  );
}
