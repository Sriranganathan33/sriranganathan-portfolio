"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Search, Smartphone } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type PointerEvent } from "react";
import {
  ADDITIONAL_CONTRIBUTIONS,
  MCP_ARCHITECTURE_LAYERS,
  PROJECTS,
  type ProjectData,
} from "@/data/portfolio";

const FILTERS = ["All", "Python", "Django", "React", "AI", "PHP", "React Native"];

function Project3DStage({ project }: { project: ProjectData }) {
  if (project.id === "proplilly-mobile") {
    return (
      <div className="relative h-44 w-full rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#061c28] to-[#0a0f1f] flex items-center justify-center overflow-hidden mb-5">
        <motion.div
          animate={{ rotateY: [-8, 8, -8], y: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformPerspective: 700 }}
          className="w-24 h-36 rounded-[20px] border-2 border-cyan-300/40 bg-[#040c14] p-2 flex flex-col justify-between shadow-[0_20px_35px_-10px_rgba(34,211,238,0.35)]"
        >
          <div className="mx-auto w-8 h-1.5 rounded-full bg-white/15" />
          <div className="space-y-1.5 my-1">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-white">Proplilly</span>
              <Smartphone className="w-2.5 h-2.5 text-cyan-400" />
            </div>
            <div className="h-6 rounded-md bg-cyan-500/15 border border-cyan-400/30" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-6 rounded-md bg-white/5 border border-white/10" />
              <div className="h-6 rounded-md bg-white/5 border border-white/10" />
            </div>
          </div>
          <div className="mx-auto w-8 h-0.5 rounded-full bg-white/25" />
        </motion.div>
      </div>
    );
  }

  const stageNodes =
    project.id === "proplilly-web"
      ? ["6 Login Roles", "RBAC Auth", "MCP Layer", "AI Engine"]
      : project.architectureLayers.map((l) => l.label);

  return (
    <div
      style={{ perspective: "700px" }}
      className="relative min-h-[176px] w-full rounded-2xl border border-teal-400/20 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.18),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(139,92,246,0.18),transparent_60%)] bg-[#04121b] p-5 flex items-center justify-center overflow-hidden mb-5"
    >
      <div className="grid grid-cols-2 gap-3.5 w-full max-w-sm">
        {stageNodes.slice(0, 4).map((node, i) => (
          <motion.div
            key={node}
            animate={{ y: i % 2 === 0 ? [-2, 2, -2] : [2, -2, 2] }}
            transition={{
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transform: "rotateX(10deg)" }}
            className="rounded-xl border border-teal-400/35 bg-[#08222e]/90 px-3.5 py-3 text-center shadow-[0_5px_0_rgba(15,118,110,0.55)]"
          >
            <span className="block font-mono text-[10px] text-teal-300 mb-0.5">
              0{i + 1}
            </span>
            <span className="block text-xs font-semibold text-white leading-snug">
              {node}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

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

  const handleCardMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((0.5 - (e.clientY - rect.top) / rect.height) * 7).toFixed(2);
    const ry = (((e.clientX - rect.left) / rect.width - 0.5) * 7).toFixed(2);
    card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const handleCardLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  return (
    <section
      id="projects"
      className="relative z-10 py-28 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10"
      >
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
      </motion.div>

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
                  ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-md shadow-teal-500/20"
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
              initial={{ opacity: 0, rotateX: 16, y: 36 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{
                duration: 0.55,
                delay: (index % 2) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              style={{ transformPerspective: 1000 }}
            >
              <Link
                href={`/projects/${project.id}`}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                style={{ transition: "transform 0.2s ease, border-color 0.25s ease" }}
                className="group relative overflow-hidden rounded-3xl bg-[#061822]/90 border border-teal-400/20 backdrop-blur-md hover:border-teal-400/60 hover:shadow-[0_24px_60px_-20px_rgba(45,212,191,0.3)] flex flex-col justify-between p-6 sm:p-7 h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs tracking-widest text-teal-300">
                      PROJECT {project.number}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                  </div>

                  {/* Interactive 3D Architectural Stage */}
                  <Project3DStage project={project} />

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 text-[11px] font-semibold tracking-wider text-[#041018] uppercase bg-teal-300 rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 text-[11px] font-mono text-slate-200 border border-white/20 rounded-full">
                      {project.tech}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-teal-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-teal-300 group-hover:text-white">
                  <span>Open Case Study Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* Proplilly 6-Role RBAC & MCP Architecture */}
      <motion.div
        initial={{ opacity: 0, rotateX: 12, y: 30 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ duration: 0.65 }}
        viewport={{ once: true }}
        style={{ transformPerspective: 1000 }}
        className="mt-20 rounded-3xl bg-[#061822]/85 border border-teal-400/25 p-7 md:p-10"
      >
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
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="w-full rounded-2xl bg-[#031017] border border-teal-400/25 p-4 flex items-start gap-4 hover:border-teal-300/60 transition-colors"
              >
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
              </motion.div>
              {idx < MCP_ARCHITECTURE_LAYERS.length - 1 && (
                <ArrowDown className="w-4 h-4 text-teal-400 my-1.5" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Additional Engineering Contributions */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-5 tracking-tight">
          Additional Engineering Contributions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ADDITIONAL_CONTRIBUTIONS.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-[#061822]/70 border border-white/10 p-4 text-sm font-medium text-slate-200 hover:border-teal-400/40 transition-colors"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
