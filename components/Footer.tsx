"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#050816]/90 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-center sm:text-left">
          <span className="text-base font-bold tracking-[0.18em] text-[#F4F7FF]">
            {PROFILE.logo}
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <p className="text-sm text-[#A4B1C7]">
            Designed and built by Shaik Farook.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-lg bg-[#101A30]/70 border border-white/10 text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-lg bg-[#101A30]/70 border border-white/10 text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#101A30]/80 border border-[#36BFFA]/25 text-xs font-mono text-[#36BFFA] hover:text-[#00E5FF] hover:border-[#00E5FF]/50 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
