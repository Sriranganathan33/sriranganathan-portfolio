"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES, TOOLKIT_GROUPS } from "@/data/portfolio";

export default function SkillsAndToolkit() {
  return (
    <section
      id="skills"
      className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Technical Skills */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-16 tracking-tighter text-white"
        >
          Technical Ecosystem
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
            >
              <h3 className="text-lg font-bold text-white mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono text-gray-300 bg-white/5 border border-white/10 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Developer Toolkit */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-12 tracking-tighter text-white"
        >
          Tools That Power My Workflow.
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOOLKIT_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-4">
                {group.category}
              </p>
              <ul className="space-y-2.5">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="text-base font-semibold text-white"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
