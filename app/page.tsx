import AboutAndContact from "@/components/AboutAndContact";
import CyberCityCanvas from "@/components/CyberCityCanvas";
import Experience from "@/components/Experience";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import PortfolioGuide from "@/components/PortfolioGuide";
import ProcessAndLab from "@/components/ProcessAndLab";
import Projects from "@/components/Projects";
import TechSphere from "@/components/TechSphere";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <CyberCityCanvas />
      <Navbar />
      <HeroSection />
      <Experience />
      <Projects />
      <TechSphere />
      <ProcessAndLab />
      <AboutAndContact />
      <PortfolioGuide />
      <footer className="relative z-10 py-12 text-center text-gray-500 text-sm border-t border-white/10 bg-[#031017]/90">
        <p className="text-white font-semibold mb-1">{PROFILE.name}</p>
        <p className="text-xs text-gray-400 mb-3">{PROFILE.title}</p>
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
