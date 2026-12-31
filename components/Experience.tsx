"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-28 px-4 md:px-10 max-w-6xl mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-3">
          Journey &amp; Credentials
        </p>
        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white">
          Career &amp; Education
        </h2>
      </motion.div>

      <div className="relative pl-6 md:pl-10 space-y-10">
        {/* Animated Glowing Timeline Spine */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          style={{ originY: 0 }}
          className="absolute left-2 md:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-teal-400 via-blue-500 to-violet-500"
        />

        {/* Rubixe AI Solutions 3D Card */}
        <motion.div
          initial={{ opacity: 0, rotateX: 16, y: 36 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          whileHover={{ y: -4, scale: 1.008 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          style={{ transformPerspective: 1100 }}
          className="relative rounded-3xl border border-teal-400/25 bg-gradient-to-br from-[#071c26]/90 to-[#041018]/95 p-6 md:p-9 shadow-[0_24px_60px_-24px_rgba(45,212,191,0.28)]"
        >
          {/* Pulsing Orbital Node */}
          <span className="absolute -left-[25px] md:-left-[35px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-teal-300 bg-[#03111a] shadow-[0_0_16px_rgba(45,212,191,0.85)]">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
          </span>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {EXPERIENCE.company}
                </h3>
                <span className="px-3 py-0.5 rounded-full text-xs font-mono bg-teal-500/15 border border-teal-400/35 text-teal-300">
                  Current Role
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-300">
                  <Briefcase className="w-4 h-4" />
                  {EXPERIENCE.role}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <MapPin className="w-4 h-4 text-violet-400" />
                  {EXPERIENCE.location}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-center px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] font-mono text-xs text-teal-200">
              <Calendar className="w-3.5 h-3.5 text-teal-400" />
              <span>{EXPERIENCE.period}</span>
            </div>
          </div>

          <p className="text-slate-300 leading-relaxed mb-6">
            {EXPERIENCE.description}
          </p>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {EXPERIENCE.contributions.map((item, idx) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.02 }}
                viewport={{ once: true }}
                className="px-3.5 py-2 text-xs font-mono text-teal-100 bg-white/[0.04] border border-teal-400/20 rounded-xl hover:border-teal-300/60 hover:bg-teal-500/15 transition-colors"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Sathyabama University 3D Card */}
        <motion.div
          initial={{ opacity: 0, rotateX: 16, y: 36 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          whileHover={{ y: -4, scale: 1.008 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          style={{ transformPerspective: 1100 }}
          className="relative rounded-3xl border border-blue-400/25 bg-gradient-to-br from-[#071828]/90 to-[#041018]/95 p-6 md:p-9 shadow-[0_24px_60px_-24px_rgba(59,130,246,0.28)]"
        >
          <span className="absolute -left-[25px] md:-left-[35px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-blue-300 bg-[#03111a] shadow-[0_0_16px_rgba(59,130,246,0.85)]">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
          </span>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {PROFILE.education.university}
                </h3>
                <p className="text-base md:text-lg text-cyan-300 font-medium mt-1">
                  {PROFILE.education.degree} &mdash;{" "}
                  {PROFILE.education.specialization}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-center">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Graduation
                </span>
                <span className="block text-base font-bold text-white">
                  {PROFILE.education.graduation}
                </span>
              </div>
              <div className="rounded-xl border border-teal-400/30 bg-teal-500/10 px-4 py-2.5 flex items-center gap-2">
                <Award className="w-4 h-4 text-teal-300" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-teal-200">
                    CGPA
                  </span>
                  <span className="block text-base font-bold text-white">
                    {PROFILE.education.cgpa}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
