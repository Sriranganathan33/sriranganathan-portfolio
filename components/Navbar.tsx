"use client";

import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

const LINKS = [
  { href: "#hero", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Stack" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [light, setLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 pt-3">
      <nav
        aria-label="Main Navigation"
        className="max-w-7xl mx-auto flex items-center justify-between rounded-2xl border border-white/10 bg-[#051018]/80 backdrop-blur-xl px-4 py-2.5 shadow-lg"
      >
        <a
          href="#hero"
          className="font-bold text-sm tracking-tight text-white flex items-center gap-2"
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-blue-600 flex items-center justify-center text-xs font-extrabold text-[#03111a]">
            SJ
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch theme"
            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors"
          >
            {light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <a
            href={PROFILE.contact.resumeUrl}
            download="Sriranganathan_J_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white hover:bg-white/15 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-teal-300" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5 text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto rounded-2xl border border-white/10 bg-[#051018]/95 backdrop-blur-xl p-3 flex flex-col gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
