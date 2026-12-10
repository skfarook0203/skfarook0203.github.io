"use client";

import React from "react";
import { motion } from "motion/react";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Layers,
  Smartphone,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  web: Globe,
  android: Smartphone,
  backend: Database,
  tools: Wrench,
  concepts: BrainCircuit,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 bg-[#0A1023]/45">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <Layers className="w-3.5 h-3.5" />
            Capabilities &amp; Stack
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            TECHNICAL ARSENAL
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`group glass-card rounded-2xl p-6 transition-all duration-300 hover:border-[#36BFFA]/40 hover:shadow-[0_0_28px_-10px_rgba(54,191,250,0.28)] ${
                  idx % 3 === 0
                    ? "floating-block"
                    : idx % 3 === 1
                      ? "floating-block-alt"
                      : "floating-block-subtle"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#36BFFA]/15 to-[#7867FF]/15 border border-[#36BFFA]/25 text-[#00E5FF] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F4F7FF]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#A4B1C7]">{category.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-[#050816]/75 border border-white/10 text-[#F4F7FF]/90 group-hover:border-[#36BFFA]/25 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
