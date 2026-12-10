"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="glass-card-glow rounded-3xl p-7 sm:p-12 relative overflow-hidden floating-block-subtle"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#36BFFA]/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#7867FF]/15 blur-[90px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#00E5FF]">
                <Send className="w-3.5 h-3.5" />
                Connect
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F7FF] leading-tight">
                LET&apos;S BUILD SOMETHING INTELLIGENT.
              </h2>
              <p className="text-base sm:text-lg text-[#A4B1C7]">
                Have an idea, project, or opportunity? Let&apos;s connect.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#36BFFA] to-[#7867FF] text-[#050816] font-semibold text-sm shadow-[0_0_24px_-6px_rgba(54,191,250,0.65)] hover:shadow-[0_0_32px_-4px_rgba(0,229,255,0.8)] transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#050816]/80 border border-[#36BFFA]/30 text-[#F4F7FF] text-sm font-medium hover:border-[#00E5FF] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#00E5FF]" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#36BFFA]" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="p-4 rounded-2xl bg-[#050816]/75 border border-white/10 hover:border-[#36BFFA]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#36BFFA]">
                    <Mail className="w-4 h-4" />
                    Email
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#F4F7FF] break-all">
                    {PROFILE.email}
                  </p>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="p-4 rounded-2xl bg-[#050816]/75 border border-white/10 hover:border-[#36BFFA]/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#36BFFA]">
                    <Phone className="w-4 h-4" />
                    Phone
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#F4F7FF]">
                    {PROFILE.phone}
                  </p>
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-[#050816]/75 border border-white/10">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#7867FF]">
                  <MapPin className="w-4 h-4" />
                  Location
                </div>
                <p className="mt-2 text-sm font-medium text-[#F4F7FF]">
                  {PROFILE.location}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#050816]/85 border border-white/10 text-sm text-[#F4F7FF] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinkedInIcon className="w-4 h-4 text-[#36BFFA]" />
                    LinkedIn
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#050816]/85 border border-white/10 text-sm text-[#F4F7FF] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <GitHubIcon className="w-4 h-4 text-[#36BFFA]" />
                    GitHub
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>

                <a
                  href={PROFILE.firstPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#050816]/85 border border-white/10 text-sm text-[#F4F7FF] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#7867FF]" />
                    v1 Portfolio
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
