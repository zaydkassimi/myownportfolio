"use client";

import { certifications } from "@/data/portfolio";
import { motion } from "framer-motion";
import Link from "next/link";
import { CertCard } from "./CertCard";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-16 md:py-32">
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1a1a1a 0.8px, transparent 0.8px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-14"
        >
          <p className="text-[11px] text-[#1a1a1a]/30 uppercase tracking-[0.2em] font-medium mb-3">
            /Certifications
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight text-[#1a1a1a]">
            Certifications
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {certifications.slice(0, 3).map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mt-8 md:mt-12"
        >
          <Link
            href="/certifications"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1a1a1a] text-white text-sm font-medium tracking-wide rounded-full hover:bg-[#1a1a1a]/80 transition-colors"
          >
            View all Certifications
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
