"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Search, Smartphone } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ADDITIONAL_CONTRIBUTIONS,
  MCP_ARCHITECTURE_LAYERS,
  PROJECTS,
} from "@/data/portfolio";

const FILTERS = ["All", "Python", "Django", "React", "AI", "PHP", "React Native"];

export default function Projects() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesFilter =
        activeFilter === "All" ||
        p.techList.some((t) =>
          t.toLowerCase().includes(activeFilter.toLowerCase())
        );
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [query, activeFilter]);

  return (
    <section
      id="projects"
      className="relative z-10 py-28 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
    >
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-2">
          Selected Works
        </p>
        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white">
          Featured Projects
        </h2>
        <p className="text-slate-400 mt-3 max-w-2xl">
          Search or filter by stack. Click any project to open its dedicated
          case-study page.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="w-full rounded-xl border border-white/10 bg-[#061822]/90 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === f
                  ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:border-teal-400/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-slate-400 mb-16">
          No projects match. Clear your search or select <strong>All</strong>.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group relative overflow-hidden rounded-3xl bg-[#061822]/85 border border-teal-400/20 backdrop-blur-md transition-all hover:border-teal-400/55 hover:shadow-2xl hover:shadow-teal-500/10 min-h-[380px] flex flex-col justify-between p-7"
              >
                <div
                  className={`absolute inset-0 z-0 bg-gradient-to-br ${project.accentGradient} opacity-50 transition-opacity duration-500 group-hover:opacity-90`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-teal-300">
                    PROJECT {project.number}
                  </span>
                  {project.id === "proplilly-mobile" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono text-cyan-200 border border-cyan-400/35 rounded-full bg-cyan-500/15">
                      <Smartphone className="w-3.5 h-3.5" />
                      Mobile App
                    </span>
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                  )}
                </div>

                <div className="relative z-10 mt-8">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 text-[11px] font-semibold tracking-wider text-[#041018] uppercase bg-teal-300 rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 text-[11px] font-mono text-slate-200 border border-white/20 rounded-full">
                      {project.tech}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {project.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-teal-300 group-hover:text-white">
                    <span>Open Case Study Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* Proplilly 6-Role RBAC & MCP Architecture */}
      <div className="mt-20 rounded-3xl bg-[#061822]/85 border border-teal-400/25 p-7 md:p-10">
        <div className="max-w-3xl mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-teal-400">
            Proplilly Architecture Spotlight
          </span>
          <h3 className="text-2xl md:text-4xl font-bold text-white mt-2 tracking-tight">
            Six-Role RBAC &amp; Model Context Protocol (MCP)
          </h3>
          <p className="text-slate-300 mt-2 text-sm md:text-base">
            MCP is integrated across all six login roles, ensuring every
            AI-powered capability respects authentication and role-based
            permissions.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {MCP_ARCHITECTURE_LAYERS.map((layer, idx) => (
            <div key={layer.step} className="flex flex-col items-center">
              <div className="w-full rounded-2xl bg-[#031017] border border-teal-400/20 p-4 flex items-start gap-4">
                <span className="font-mono text-xs text-teal-400 mt-1">
                  {layer.step}
                </span>
                <div>
                  <h4 className="text-base font-semibold text-white">
                    {layer.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {layer.detail}
                  </p>
                </div>
              </div>
              {idx < MCP_ARCHITECTURE_LAYERS.length - 1 && (
                <ArrowDown className="w-4 h-4 text-teal-400 my-1.5" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Additional Engineering Contributions */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-5 tracking-tight">
          Additional Engineering Contributions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ADDITIONAL_CONTRIBUTIONS.map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-sm font-medium text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
