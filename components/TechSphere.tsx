"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SKILL_CATEGORIES, TOOLKIT_GROUPS } from "@/data/portfolio";

export default function TechSphere() {
  const [activeCategory, setActiveCategory] = useState(
    SKILL_CATEGORIES[0].title
  );
  const sphereRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);

  const allWords = useMemo(
    () => SKILL_CATEGORIES.flatMap((cat) => cat.items),
    []
  );

  useEffect(() => {
    const container = sphereRef.current;
    if (!container) return;

    const spans = Array.from(container.querySelectorAll("span"));
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderOrbit = () => {
      const radius = Math.min(container.clientWidth * 0.36, 200);
      const a = angleRef.current;
      spans.forEach((el, i) => {
        const y = 1 - (2 * (i + 0.5)) / spans.length;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const t = i * 2.4 + a;
        const z = Math.sin(t) * r;
        const x = Math.cos(t) * r * radius;
        const py = y * 135;
        const scale = 0.78 + z * 0.25;
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${py.toFixed(1)}px) scale(${scale.toFixed(2)})`;
        el.style.opacity = `${(0.45 + (z + 1) * 0.275).toFixed(2)}`;
      });
    };

    renderOrbit();

    const onPointerMove = (e: PointerEvent) => {
      if (e.buttons > 0 || e.pointerType === "mouse") {
        angleRef.current += e.movementX * 0.005;
        renderOrbit();
      }
    };
    container.addEventListener("pointermove", onPointerMove);

    let rafId = 0;
    if (!reducedMotion) {
      const tick = () => {
        if (!document.hidden) {
          const rect = container.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            angleRef.current += 0.0035;
            renderOrbit();
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
    };
  }, [allWords.length]);

  const currentCategory =
    SKILL_CATEGORIES.find((c) => c.title === activeCategory) ??
    SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="relative z-10 py-24 px-4 md:px-10 max-w-7xl mx-auto border-t border-white/10"
    >
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-teal-400 mb-2">
          Technology Ecosystem
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Skills &amp; Developer Toolkit
        </h2>
      </div>

      {/* Interactive Rotating 3D Word Sphere */}
      <div className="rounded-3xl border border-teal-400/20 bg-[#04141d]/75 backdrop-blur-md p-6 mb-10">
        <div
          ref={sphereRef}
          aria-hidden="true"
          className="relative h-[320px] w-full overflow-hidden touch-pan-y select-none"
        >
          {allWords.map((word) => (
            <span
              key={word}
              className="absolute left-1/2 top-1/2 whitespace-nowrap font-mono text-xs sm:text-sm font-semibold text-teal-200 px-3 py-1 rounded-full border border-teal-400/25 bg-[#08202b]/80"
            >
              {word}
            </span>
          ))}
        </div>
        <p className="text-center font-mono text-[11px] uppercase tracking-widest text-slate-400">
          Interactive 3D Technology Sphere — Move cursor to spin
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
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

      {/* Active Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {currentCategory.items.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-teal-400/20 bg-[#071c26]/80 p-5 flex items-center justify-between"
          >
            <span className="font-semibold text-white">{item}</span>
            <span className="font-mono text-[11px] text-teal-300 uppercase">
              {currentCategory.title.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>

      {/* Developer Toolkit */}
      <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-6">
        Tools That Power My Workflow.
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TOOLKIT_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-teal-400 mb-3">
              {group.category}
            </p>
            <ul className="space-y-2">
              {group.tools.map((tool) => (
                <li key={tool} className="text-sm font-semibold text-white">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
