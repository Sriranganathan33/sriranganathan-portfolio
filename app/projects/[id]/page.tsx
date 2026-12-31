import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, Smartphone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MCP_ARCHITECTURE_LAYERS, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: { id: string };
}) {
  const index = PROJECTS.findIndex((p) => p.id === params.id);
  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-[#121212] text-[#ededed] py-20 px-4 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-12">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Selected Works</span>
          </Link>
          <span className="font-mono text-xs text-gray-400">
            PROJECT {project.number} / {project.category}
          </span>
        </div>

        {/* Title & Overview */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
          {project.title}
        </h1>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-12">
          {project.techList.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1.5 text-xs font-mono text-gray-200 bg-white/5 border border-white/10 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Smartphone Mockup for Proplilly Mobile */}
        {project.id === "proplilly-mobile" && (
          <div className="mb-12 rounded-3xl bg-white/[0.03] border border-white/10 p-10 flex items-center justify-center">
            <div className="w-44 h-80 rounded-[32px] border-2 border-white/25 bg-[#0a0a0a] p-3 flex flex-col justify-between shadow-2xl">
              <div className="mx-auto w-16 h-3 rounded-full bg-white/10" />
              <div className="flex-1 my-3 rounded-2xl bg-[#141418] p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Proplilly</span>
                  <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="h-14 rounded-xl bg-white/5 border border-white/10 p-2">
                  <div className="h-2 w-16 rounded bg-white/30" />
                  <div className="h-1.5 w-24 rounded bg-white/15 mt-2" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-14 rounded-xl bg-white/5 border border-white/10" />
                  <div className="h-14 rounded-xl bg-white/5 border border-white/10" />
                </div>
              </div>
              <div className="mx-auto w-14 h-1 rounded-full bg-white/30" />
            </div>
          </div>
        )}

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-3">
              Engineering Challenge
            </p>
            <p className="text-gray-300 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-3">
              Implemented Solution
            </p>
            <p className="text-gray-300 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Features & Contributions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
            <h2 className="text-xl font-bold text-white mb-4">Main Features</h2>
            <ul className="space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Engineering Contributions
            </h2>
            <ul className="space-y-3">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technical Architecture */}
        <div className="rounded-2xl bg-[#0a0a0a] border border-white/10 p-6 md:p-8 mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">
            Technical Architecture
          </p>
          <p className="text-gray-300 mb-6">{project.architectureSummary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.architectureLayers.map((layer, idx) => (
              <div
                key={layer.label}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4"
              >
                <span className="font-mono text-xs text-gray-500">
                  0{idx + 1}
                </span>
                <p className="font-semibold text-white mt-1">{layer.label}</p>
                <p className="text-sm text-gray-400 mt-1">{layer.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Proplilly 6-Role MCP Architecture */}
        {project.id === "proplilly-web" && (
          <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Six-Role RBAC &amp; MCP Architecture
            </h2>
            <div className="max-w-xl mx-auto">
              {MCP_ARCHITECTURE_LAYERS.map((layer, idx) => (
                <div key={layer.step} className="flex flex-col items-center">
                  <div className="w-full rounded-xl bg-[#0a0a0a] border border-white/10 p-4 flex items-start gap-3">
                    <span className="font-mono text-xs text-gray-500 mt-1">
                      {layer.step}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{layer.title}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {layer.detail}
                      </p>
                    </div>
                  </div>
                  {idx < MCP_ARCHITECTURE_LAYERS.length - 1 && (
                    <ArrowDown className="w-4 h-4 text-gray-500 my-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-8">
          <Link
            href={`/projects/${prevProject.id}`}
            className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 hover:bg-white/[0.06] transition-colors flex items-center justify-between"
          >
            <div>
              <span className="text-xs font-mono text-gray-500 uppercase">
                Previous Project
              </span>
              <p className="font-semibold text-white mt-1">
                {prevProject.number}. {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="w-4 h-4 text-gray-400 shrink-0" />
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 hover:bg-white/[0.06] transition-colors flex items-center justify-between text-right"
          >
            <ArrowRight className="w-4 h-4 text-gray-400 shrink-0" />
            <div>
              <span className="text-xs font-mono text-gray-500 uppercase">
                Next Project
              </span>
              <p className="font-semibold text-white mt-1">
                {nextProject.number}. {nextProject.title}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
