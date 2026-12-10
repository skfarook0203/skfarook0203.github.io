"use client";

import React from "react";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { EDUCATION_TIMELINE } from "@/data/portfolio";

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28 bg-[#0A1023]/45">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Foundation
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            EDUCATION
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-10 border-l border-[#36BFFA]/25 space-y-8">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative"
            >
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 h-3.5 w-3.5 rounded-full bg-[#050816] border-2 border-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />

              <div
                className={`glass-card rounded-2xl p-6 sm:p-7 hover:border-[#36BFFA]/35 transition-colors ${
                  idx % 2 === 0 ? "floating-block" : "floating-block-alt"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#F4F7FF]">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#36BFFA] font-medium">
                      {item.institution}
                    </p>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#050816]/80 border border-[#36BFFA]/30 text-[#00E5FF] shrink-0">
                    {item.score}
                  </span>
                </div>

                <p className="mt-3 text-xs sm:text-sm font-mono text-[#A4B1C7]">
                  {item.period}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
