"use client";

import { experience } from "@/data/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

function ExpCard({
  exp,
  index,
}: {
  exp: (typeof experience)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative bg-white rounded-xl md:rounded-2xl border border-[#1a1a1a]/[0.06] overflow-hidden hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1">
        {/* Top: Logo bar */}
        <div className="bg-[#fafafa] border-b border-[#1a1a1a]/[0.06] px-5 md:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-8 md:h-9 flex items-center">
              <img
                src="/img/INETUM_LOGO.png"
                alt="Inetum"
                className="h-full w-auto object-contain"
              />
            </div>
            <span className="text-[#1a1a1a]/15 text-lg font-light">|</span>
            <p className="text-[11px] md:text-xs text-[#1a1a1a]/35 font-medium">
              Casablanca, Morocco
            </p>
          </div>
          <span className="shrink-0 text-[10px] md:text-[11px] font-semibold text-[#1a1a1a]/50 border border-[#1a1a1a]/15 px-3 py-1 rounded-full">
            {exp.period}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          <h3 className="font-display text-lg md:text-xl font-black text-[#1a1a1a] tracking-tight mb-3">
            {exp.role}
          </h3>

          <p className="text-sm text-[#1a1a1a]/45 leading-relaxed mb-4">
            {exp.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] md:text-[11px] font-semibold text-[#1a1a1a]/45 bg-[#1a1a1a]/[0.04] border border-[#1a1a1a]/[0.06] px-2 py-0.5 rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* View Project Button */}
          {exp.projectSlug && (
            <Link
              href={`/projects/${exp.projectSlug}`}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1a1a1a] bg-[#1a1a1a]/[0.04] hover:bg-[#1a1a1a] hover:text-white border border-[#1a1a1a]/[0.08] px-4 py-2 rounded-lg transition-all duration-300"
            >
              View Project
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 md:py-32">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 L40 40 L0 40 Z' fill='none' stroke='%231a1a1a' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-16"
        >
          <p className="text-[11px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] font-medium mb-4">
            /Professional Experience
          </p>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1a1a1a]">
            Professional Experience
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:gap-5">
          {experience.map((exp, i) => (
            <ExpCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
