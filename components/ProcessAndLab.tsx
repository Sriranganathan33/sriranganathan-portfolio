"use client";

import { Bot, Cpu, Sparkles, Workflow } from "lucide-react";
import { useState } from "react";

const PROCESS_STEPS = [
  {
    title: "Understand requirements",
    detail: "Clarify users, business workflows, edge cases, and constraints.",
  },
  {
    title: "Design architecture",
    detail: "Plan relational data models, user roles, RBAC, and service boundaries.",
  },
  {
    title: "Build backend & APIs",
    detail: "Implement clean business logic, REST endpoints, and database queries.",
  },
  {
    title: "Integrate frontend & mobile",
    detail: "Connect React web interfaces and React Native mobile clients to APIs.",
  },
  {
    title: "Secure",
    detail: "Add authentication, Google OAuth, Magic-Link, OTP, and role-based access control.",
  },
  {
    title: "Integrate AI & services",
    detail: "Connect LLM/RAG capabilities, MCP layers, Zoom API, and payment gateways.",
  },
  {
    title: "Test & optimize",
    detail: "Run automated tests, validate workflows, and optimize slow SQL queries.",
  },
  {
    title: "Deploy & maintain",
    detail: "Package with Docker, deploy to cloud infrastructure, monitor, and iterate.",
  },
];

const AI_LAB_ITEMS = [
  "AI application integration",
  "LLM-powered applications",
  "Retrieval-Augmented Generation (RAG)",
  "AI agents",
  "Model Context Protocol (MCP) integrations",
  "Developer productivity tools",
  "Workflow automation",
];

export default function ProcessAndLab() {
  const [selectedStep, setSelectedStep] = useState(0);

  return (
    <>
      {/* How I Build */}
      <section
        id="process"
        className="relative z-10 py-24 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
      >
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-2">
            Engineering Methodology
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            How I Build
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {PROCESS_STEPS.map((step, idx) => (
            <button
              key={step.title}
              type="button"
              onClick={() => setSelectedStep(idx)}
              className={`rounded-2xl p-4 text-left border transition-all ${
                selectedStep === idx
                  ? "border-teal-400 bg-teal-500/15 text-white shadow-lg shadow-teal-500/10"
                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <span className="font-mono text-xs text-teal-400 block mb-1">
                0{idx + 1}
              </span>
              <span className="font-semibold text-sm">{step.title}</span>
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="rounded-2xl border border-teal-400/25 bg-[#061822]/90 p-6 flex items-start gap-4"
        >
          <Workflow className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white">
              0{selectedStep + 1}. {PROCESS_STEPS[selectedStep].title}
            </p>
            <p className="text-sm text-slate-300 mt-1">
              {PROCESS_STEPS[selectedStep].detail}
            </p>
          </div>
        </div>
      </section>

      {/* AI & Innovation Lab */}
      <section
        id="lab"
        className="relative z-10 py-24 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
      >
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
            AI &amp; Automation
          </p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            AI &amp; Innovation Lab
          </h2>
          <p className="text-slate-400 mt-3 max-w-2xl">
            Areas of hands-on experience and engineering focus in intelligent,
            context-aware software systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AI_LAB_ITEMS.map((item, idx) => {
            const Icon = idx % 3 === 0 ? Sparkles : idx % 3 === 1 ? Bot : Cpu;
            return (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-center gap-3.5 hover:border-cyan-400/35 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-white">{item}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
