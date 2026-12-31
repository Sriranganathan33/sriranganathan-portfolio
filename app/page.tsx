import ScrollyCanvas from "@/components/ScrollyCanvas";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import SkillsAndToolkit from "@/components/SkillsAndToolkit";
import AboutAndContact from "@/components/AboutAndContact";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      <ScrollyCanvas />
      <Experience />
      <Projects />
      <SkillsAndToolkit />
      <AboutAndContact />
      <footer className="py-12 text-center text-gray-500 text-sm border-t border-white/5 bg-[#0a0a0a]">
        <p className="text-white font-semibold mb-1">{PROFILE.name}</p>
        <p className="text-xs text-gray-500 mb-3">{PROFILE.title}</p>
        <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
      </footer>
    </main>
  );
}
