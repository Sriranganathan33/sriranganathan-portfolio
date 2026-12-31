"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SKILL_CATEGORIES, TOOLKIT_GROUPS } from "@/data/portfolio";
import { ToolBrandIcon } from "./ToolIcons";

export default function TechSphere() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleCategories =
    activeCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === activeCategory);

  return (
    <section
      id="skills"
      className="relative z-10 py-24 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-2">
          Technology Ecosystem
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Skills &amp; Developer Toolkit
        </h2>
      </motion.div>

      {/* Clean Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            activeCategory === "All"
              ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg shadow-teal-500/20"
              : "border border-white/10 bg-white/5 text-slate-300 hover:border-teal-400/40 hover:text-white"
          }`}
        >
          All Domains
        </button>
        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.title}
            type="button"
            onClick={() => setActiveCategory(cat.title)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === cat.title
                ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg shadow-teal-500/20"
                : "border border-white/10 bg-white/5 text-slate-300 hover:border-teal-400/40 hover:text-white"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* 3D Perspective Animated Skill Cards with Original Icons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
        {visibleCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, rotateX: 16, y: 28 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{
              duration: 0.55,
              delay: (idx % 4) * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            viewport={{ once: true }}
            style={{ transformPerspective: 1000 }}
            className="rounded-3xl border border-teal-400/20 bg-gradient-to-br from-[#071c26]/90 to-[#041018]/95 p-6 shadow-[0_20px_50px_-24px_rgba(45,212,191,0.22)]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {cat.title}
              </h3>
              <span className="font-mono text-xs text-teal-400">
                0{idx + 1}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {cat.items.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-teal-400/20 bg-white/[0.04] font-mono text-xs text-teal-100 hover:border-teal-300/60 hover:bg-teal-500/15 transition-colors"
                >
                  <ToolBrandIcon name={tech} className="w-4 h-4 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Developer Toolkit with Original Brand Icons */}
      <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-6">
        Tools That Power My Workflow.
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TOOLKIT_GROUPS.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, rotateX: 14, y: 24 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
            viewport={{ once: true }}
            style={{ transformPerspective: 900 }}
            className="rounded-2xl border border-white/10 bg-[#061822]/80 p-5 hover:border-teal-400/40 transition-colors"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-teal-400 mb-4">
              {group.category}
            </p>
            <ul className="space-y-3">
              {group.tools.map((tool) => (
                <li
                  key={tool}
                  className="flex items-center gap-3 text-sm font-semibold text-white"
                >
                  <span className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center shrink-0">
                    <ToolBrandIcon name={tool} className="w-4 h-4" />
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
