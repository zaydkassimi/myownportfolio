"use client";

import type { Certification } from "@/data/portfolio";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function CertCard({ cert, index }: { cert: Certification; index: number }) {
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
      <div className="relative bg-white rounded-xl md:rounded-2xl border border-[#1a1a1a]/[0.06] overflow-hidden hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 h-full flex flex-col">
        {/* Fixed image area */}
        <div className="relative w-full aspect-[4/3] bg-[#e8e8e8] flex items-center justify-center overflow-hidden shrink-0 p-3 md:p-5">
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_1px_1px,#1a1a1a_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />
          {cert.image ? (
            <div className="relative w-full h-full flex items-center justify-center p-2">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                className="object-contain p-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M7 8h10M7 12h10M7 16h6" />
            </svg>
          )}
        </div>

        {/* Text content */}
        <div className="relative p-4 md:p-5 flex-1 flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-[#f0f0f0] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <p className="relative text-[10px] uppercase tracking-[0.15em] text-[#1a1a1a]/40 font-medium mb-2">
            {cert.provider}
          </p>
          <h3 className="relative font-display text-base md:text-lg font-bold text-[#1a1a1a] leading-tight mb-2">
            {cert.title}
          </h3>
          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-[#1a1a1a]/[0.06]" />
            <span className="text-[10px] font-mono text-[#1a1a1a]/30">{cert.year}</span>
          </div>
        </div>

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#1a1a1a]/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}
