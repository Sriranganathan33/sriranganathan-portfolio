"use client";

import { motion } from "framer-motion";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-20 tracking-tighter text-white text-center"
        >
          Career &amp; Education
        </motion.h2>

        <div className="relative border-l border-white/20 ml-4 md:ml-0 md:pl-0 space-y-14">
          {/* Rubixe AI Solutions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />

            <div className="text-sm text-gray-500 font-mono mb-2 uppercase tracking-widest">
              {EXPERIENCE.period} &bull; {EXPERIENCE.location}
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">
              {EXPERIENCE.company}
            </h3>
            <h4 className="text-xl text-gray-400 mb-4">{EXPERIENCE.role}</h4>
            <p className="text-gray-300 leading-relaxed max-w-2xl mb-6">
              {EXPERIENCE.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {EXPERIENCE.contributions.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-xs text-gray-200 bg-white/5 border border-white/10 rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="relative pl-8 md:pl-12"
          >
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white/70 rounded-full" />

            <div className="text-sm text-gray-500 font-mono mb-2 uppercase tracking-widest">
              Graduation: {PROFILE.education.graduation} &bull; CGPA:{" "}
              {PROFILE.education.cgpa}
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">
              {PROFILE.education.university}
            </h3>
            <h4 className="text-xl text-gray-400 mb-2">
              {PROFILE.education.degree} — {PROFILE.education.specialization}
            </h4>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
