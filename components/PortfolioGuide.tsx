"use client";

import { Sparkles, X } from "lucide-react";
import { useState } from "react";

const QA_MAP: Record<string, string> = {
  "Who is he?":
    "Sriranganathan J is a Backend Developer & Software Engineer in Bengaluru, India, working at Rubixe AI Solutions since March 2025.",
  "AI & MCP work?":
    "Proplilly integrates AI capabilities and role-aware Model Context Protocol (MCP) across all six login roles. The Candidate Portal / LMS also includes integrated AI features.",
  "Main stack?":
    "Python, Django, PHP, Node.js, REST APIs, React, React Native, SQL, Docker, and AWS.",
  Education:
    "B.E. in Computer Science and Engineering from Sathyabama University (2025), CGPA 8.47.",
  "Contact details?":
    "Email: sriranganathanj893@gmail.com | Phone: +91 9342217610 | LinkedIn: linkedin.com/in/sriranganathanj33 | GitHub: github.com/Sriranganathan33",
};

export default function PortfolioGuide() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("Pick a question below.");

  return (
    <div className="fixed right-4 bottom-4 z-40">
      {open && (
        <div className="mb-3 w-[min(340px,calc(100vw-32px))] rounded-2xl border border-teal-400/35 bg-[#061822]/95 backdrop-blur-xl p-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
            <span className="font-semibold text-sm text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Portfolio Guide
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Portfolio Guide"
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p
            aria-live="polite"
            className="text-xs sm:text-sm text-slate-200 leading-relaxed min-h-[64px] mb-3"
          >
            {answer}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {Object.keys(QA_MAP).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setAnswer(QA_MAP[q])}
                className="px-2.5 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs text-teal-200 hover:border-teal-400/50 hover:bg-teal-500/15 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-semibold shadow-lg shadow-teal-500/25 hover:scale-105 transition-transform"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Portfolio Guide</span>
      </button>
    </div>
  );
}
