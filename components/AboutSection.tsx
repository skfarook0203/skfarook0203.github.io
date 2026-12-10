"use client";

import React from "react";
import { motion } from "motion/react";
import { Calendar, GraduationCap, MapPin, Award, Cpu } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  const profileDetails = [
    {
      icon: MapPin,
      label: "Location",
      value: PROFILE.location,
    },
    {
      icon: GraduationCap,
      label: "Education",
      value: PROFILE.educationShort,
    },
    {
      icon: Calendar,
      label: "Expected Graduation",
      value: PROFILE.expectedGraduation,
    },
    {
      icon: Award,
      label: "CGPA",
      value: PROFILE.cgpa,
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <Cpu className="w-3.5 h-3.5" />
            Profile Overview
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            ABOUT ME
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-card rounded-2xl p-7 sm:p-9 floating-block"
          >
            <p className="text-base sm:text-lg text-[#F4F7FF]/90 leading-relaxed">
              {PROFILE.summary}
            </p>

            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap gap-3">
              {[
                "AI & ML Engineering",
                "Android (Kotlin & Compose)",
                "FastAPI & Python",
                "AI-Assisted Prototyping",
              ].map((focus) => (
                <span
                  key={focus}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#050816]/70 border border-[#36BFFA]/25 text-[#36BFFA]"
                >
                  {focus}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 glass-card-glow rounded-2xl p-6 sm:p-8 floating-block-alt"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF]">
                Developer Telemetry
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A4B1C7]">
                <span className="h-2 w-2 rounded-full bg-[#00E5FF]" />
                Active
              </span>
            </div>

            <div className="space-y-4">
              {profileDetails.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-[#050816]/60 border border-white/5 hover:border-[#36BFFA]/30 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-[#36BFFA]/10 text-[#36BFFA] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#A4B1C7]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-medium text-[#F4F7FF] break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
