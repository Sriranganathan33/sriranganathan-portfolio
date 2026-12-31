"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

const Section = ({
  text,
  subText,
  align = "center",
  start,
  end,
  scrollYProgress,
}: {
  text: string;
  subText?: string;
  align?: "left" | "center" | "right";
  start: number;
  end: number;
  scrollYProgress: MotionValue<number>;
}) => {
  const opacity = useTransform(
    scrollYProgress,
    [start - 0.05, start, end, end + 0.05],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [start - 0.05, end + 0.05],
    [50, -50]
  );

  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
        ? "items-end text-right"
        : "items-center text-center";

  return (
    <motion.div
      style={{ opacity, y }}
      className={`pointer-events-none absolute inset-0 flex flex-col justify-center px-8 md:px-20 ${alignClass}`}
    >
      <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
        {text}
      </h2>
      {subText && (
        <p className="text-xl md:text-2xl text-gray-300 mt-4 font-light tracking-wide max-w-2xl">
          {subText}
        </p>
      )}
    </motion.div>
  );
};

export default function Overlay({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  return (
    <>
      <Section
        text="Sriranganathan J."
        subText="Backend Developer | Software Engineer — Bengaluru, India"
        align="center"
        start={0.05}
        end={0.2}
        scrollYProgress={scrollYProgress}
      />
      <Section
        text="Engineering Scalable Systems."
        subText="Python, Django, PHP, Node.js, React & Enterprise ERP Applications."
        align="left"
        start={0.3}
        end={0.45}
        scrollYProgress={scrollYProgress}
      />
      <Section
        text="Innovating with AI & MCP."
        subText="Role-Aware Model Context Protocol, LLM/RAG & React Native Mobile."
        align="right"
        start={0.6}
        end={0.75}
        scrollYProgress={scrollYProgress}
      />
    </>
  );
}
