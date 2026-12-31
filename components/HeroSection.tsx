"use client";

import { ArrowUpRight, Download, MapPin, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import HoloCoreCanvas from "./HoloCoreCanvas";

export default function HeroSection() {
  const [command, setCommand] = useState("");
  const [cmdHint, setCmdHint] = useState(
    "Type a command: projects, skills, experience, lab, contact"
  );

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const val = command.trim().toLowerCase();
    const map: Record<string, string> = {
      about: "about",
      skills: "skills",
      stack: "skills",
      projects: "projects",
      work: "projects",
      experience: "experience",
      process: "process",
      lab: "lab",
      ai: "lab",
      contact: "contact",
    };

    const targetId = map[val];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      setCommand("");
      setCmdHint("Type a command: projects, skills, experience, lab, contact");
    } else {
      setCommand("");
      setCmdHint("Try: projects, skills, experience, lab, or contact");
    }
  };

  return (
    <section
      id="hero"
      className="relative z-10 min-h-[92vh] flex items-center pt-28 pb-16 px-4 md:px-10 max-w-7xl mx-auto"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Brand, Tagline, CTAs & Command Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 text-xs font-mono tracking-wider uppercase mb-6">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {PROFILE.location} &bull; {PROFILE.organization}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] bg-gradient-to-r from-white via-cyan-300 to-violet-400 bg-clip-text text-transparent">
            {PROFILE.name}.
          </h1>

          <p className="mt-3 text-lg sm:text-2xl font-semibold text-white/90">
            {PROFILE.title}
          </p>

          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            &ldquo;{PROFILE.tagline}&rdquo; —{" "}
            <span className="text-slate-400">
              {PROFILE.supportingStatement}
            </span>
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:scale-[1.03] transition-transform"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-sm hover:border-cyan-400/50 hover:bg-white/10 transition-colors"
            >
              <span>Contact Me</span>
            </a>

            <a
              href={PROFILE.contact.resumeUrl}
              download="Sriranganathan_J_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-200 font-semibold text-sm hover:bg-teal-500/20 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Interactive Command Jump Bar */}
          <form onSubmit={handleCommand} className="mt-7 max-w-md">
            <div className="flex items-center gap-2.5 rounded-xl border border-teal-400/35 bg-[#06141d]/90 px-4 py-2.5 shadow-[0_0_25px_-8px_rgba(45,212,191,0.4)]">
              <Terminal className="w-4 h-4 text-teal-400 shrink-0" />
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder={cmdHint}
                aria-label="Command: type a section name and press Enter"
                className="w-full bg-transparent text-xs sm:text-sm font-mono text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </form>
        </motion.div>

        {/* Right: Floating 3D GLSL Holographic Core (no boxy frame or caption) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="w-full">
            <HoloCoreCanvas />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
