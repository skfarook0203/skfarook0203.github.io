"use client";

import React from "react";
import { motion } from "motion/react";
import { Presentation, Trophy, Users } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <Presentation className="w-3.5 h-3.5" />
            Hackathons &amp; Summits
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            ACHIEVEMENTS &amp; PARTICIPATION
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`glass-card-glow rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${
                idx % 2 === 0 ? "floating-block" : "floating-block-alt"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#7867FF]/15 border border-[#7867FF]/35 text-[#A4B1C7]">
                    {item.tag}
                  </span>
                  <div className="p-2 rounded-lg bg-[#36BFFA]/10 text-[#00E5FF]">
                    {item.id === "rack-it-up-2026" ? (
                      <Trophy className="w-4 h-4" />
                    ) : item.id === "hackpradesh-2026" ? (
                      <Users className="w-4 h-4" />
                    ) : (
                      <Presentation className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F7FF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-mono text-[#36BFFA]">
                  {item.role}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#A4B1C7] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
