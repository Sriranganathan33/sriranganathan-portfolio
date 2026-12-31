"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Smartphone } from "lucide-react";
import Link from "next/link";
import {
  ADDITIONAL_CONTRIBUTIONS,
  MCP_ARCHITECTURE_LAYERS,
  PROJECTS,
} from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-20 bg-[#121212] py-32 px-4 md:px-12 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter text-white"
        >
          Selected Works
        </motion.h2>
        <p className="text-gray-400 text-lg max-w-2xl mb-20">
          Click any project to open its dedicated technical case study page.
        </p>

        {/* All 8 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: (index % 2) * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/25 hover:shadow-2xl hover:shadow-blue-500/10 cursor-pointer min-h-[420px] flex flex-col justify-between p-8"
              >
                {/* Subtle Ambient Background Gradient */}
                <div
                  className={`absolute inset-0 z-0 bg-gradient-to-br ${project.accentGradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-gray-400">
                    PROJECT {project.number}
                  </span>
                  {project.id === "proplilly-mobile" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono text-cyan-300 border border-cyan-400/30 rounded-full bg-cyan-500/10">
                      <Smartphone className="w-3.5 h-3.5" />
                      Mobile App
                    </span>
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                  )}
                </div>

                <div className="relative z-10 mt-12 transform transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 text-xs font-medium tracking-widest text-[#121212] uppercase bg-[#ededed] rounded-full shadow-lg">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 text-xs font-medium tracking-widest text-white uppercase border border-white/30 rounded-full backdrop-blur-md">
                      {project.tech}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    {project.description}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/90 group-hover:text-white">
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Dedicated Proplilly 6-Role MCP Architecture Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 rounded-3xl bg-white/[0.03] border border-white/10 p-8 md:p-12"
        >
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-400">
              Proplilly Architecture Spotlight
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mt-2 tracking-tight">
              Six-Role RBAC &amp; Model Context Protocol (MCP)
            </h3>
            <p className="text-gray-400 mt-3 leading-relaxed">
              MCP is integrated across all six login roles, ensuring every
              AI-powered capability respects authentication and role-based
              permissions.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {MCP_ARCHITECTURE_LAYERS.map((layer, idx) => (
              <div key={layer.step} className="flex flex-col items-center">
                <div className="w-full rounded-2xl bg-[#0a0a0a] border border-white/10 p-5 flex items-start gap-4">
                  <span className="font-mono text-xs text-gray-500 mt-1">
                    {layer.step}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {layer.title}
                    </h4>
                    <p className="text-sm text-gray-400 mt-1">{layer.detail}</p>
                  </div>
                </div>
                {idx < MCP_ARCHITECTURE_LAYERS.length - 1 && (
                  <ArrowDown className="w-4 h-4 text-gray-500 my-2" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Additional Engineering Contributions */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 tracking-tight">
            Additional Engineering Contributions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ADDITIONAL_CONTRIBUTIONS.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 text-sm font-medium text-gray-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
