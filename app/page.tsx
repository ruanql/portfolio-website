import Intro from "@/components/intro";
import SectionDivider from "@/components/section-divider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import dynamic from "next/dynamic";

const About = dynamic(() => import("@/components/about"));
const Skills = dynamic(() => import("@/components/skills"));
const Experience = dynamic(() => import("@/components/experience"));
const Projects = dynamic(() => import("@/components/projects"));
const Contact = dynamic(() => import("@/components/contact"));
const ThemeToggle = dynamic(() => import("@/components/theme-toggle"));
const ScrollToTop = dynamic(() => import("@/components/scroll-to-top"));


export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <Analytics />
      <SpeedInsights />
      <Intro />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Contact />
      <ThemeToggle />
      <ScrollToTop />
    </main>
  )
}
