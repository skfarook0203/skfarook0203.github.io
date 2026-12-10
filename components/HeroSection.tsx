"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import DigitalIntelligenceCore from "./DigitalIntelligenceCore";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#36BFFA]/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 right-0 w-[520px] h-[520px] rounded-full bg-[#7867FF]/12 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#101A30]/80 border border-[#36BFFA]/25 text-xs font-mono tracking-[0.2em] text-[#00E5FF]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
              {PROFILE.greeting}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#F4F7FF] leading-[1.08]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: "easeOut" }}
              className="font-mono text-sm sm:text-base tracking-[0.14em] uppercase bg-gradient-to-r from-[#36BFFA] via-[#00E5FF] to-[#7867FF] bg-clip-text text-transparent font-semibold"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: "easeOut" }}
              className="text-base sm:text-lg text-[#A4B1C7] leading-relaxed max-w-xl"
            >
              {PROFILE.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#36BFFA] to-[#7867FF] text-[#050816] font-semibold text-sm sm:text-base shadow-[0_0_28px_-6px_rgba(54,191,250,0.6)] hover:shadow-[0_0_36px_-4px_rgba(0,229,255,0.75)] transition-all duration-300"
              >
                Explore My Projects
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#101A30]/80 border border-[#36BFFA]/30 text-[#F4F7FF] font-medium text-sm sm:text-base hover:border-[#00E5FF] hover:bg-[#101A30] transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-[#36BFFA]" />
                Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="flex items-center gap-4 pt-3"
            >
              <span className="text-xs font-mono uppercase tracking-widest text-[#A4B1C7]/75">
                Connect
              </span>
              <div className="h-px w-8 bg-[#36BFFA]/25" />
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A1023]/90 border border-white/10 text-sm text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0A1023]/90 border border-white/10 text-sm text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="w-full max-w-[560px]">
              <DigitalIntelligenceCore />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 lg:mt-4 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#A4B1C7]/70 hover:text-[#00E5FF] transition-colors"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="p-1.5 rounded-full border border-[#36BFFA]/25 bg-[#101A30]/60 group-hover:border-[#00E5FF]/60"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
