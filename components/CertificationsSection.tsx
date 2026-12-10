"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Award, BadgeCheck, Calendar, ExternalLink, ShieldCheck } from "lucide-react";
import {
  CERTIFICATION_PROVIDERS,
  CERTIFICATIONS,
  type CertificationItem,
} from "@/data/portfolio";

type FilterCategory = "All" | CertificationItem["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Google Cloud & Agents",
  "Generative AI & LLMs",
  "Prompt Engineering",
  "Databases, Workshops & Competitions",
];

export default function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 bg-[#0A1023]/30"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <Award className="w-3.5 h-3.5" />
            {CERTIFICATIONS.length} Verified Credentials on LinkedIn
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            CERTIFICATIONS &amp; CONTINUOUS LEARNING
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? CERTIFICATIONS.length
                  : CERTIFICATIONS.filter((c) => c.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                    active
                      ? "bg-[#36BFFA]/18 border border-[#00E5FF]/55 text-[#00E5FF] shadow-[0_0_16px_-4px_rgba(0,229,255,0.45)]"
                      : "bg-[#101A30]/70 border border-white/10 text-[#A4B1C7] hover:text-[#F4F7FF] hover:border-[#36BFFA]/35"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#A4B1C7]/75 mr-1">
              Issuers:
            </span>
            {CERTIFICATION_PROVIDERS.map((provider) => (
              <span
                key={provider}
                className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#050816]/80 border border-white/10 text-[#A4B1C7]"
              >
                {provider}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cert, idx) => {
            const floatClass =
              idx % 3 === 0
                ? "floating-block"
                : idx % 3 === 1
                  ? "floating-block-alt"
                  : "floating-block-subtle";

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.02, 0.25),
                }}
                className={`group glass-card rounded-xl p-5 flex flex-col justify-between hover:border-[#00E5FF]/45 hover:shadow-[0_0_24px_-8px_rgba(0,229,255,0.35)] transition-all duration-300 ${floatClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5">
                    <span className="text-xs font-mono text-[#36BFFA]">
                      #{String(cert.id).padStart(2, "0")} · {cert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#050816]/80 border border-white/10 text-[#A4B1C7] shrink-0">
                      <Calendar className="w-2.5 h-2.5 text-[#36BFFA]" />
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm sm:text-base font-semibold text-[#F4F7FF] group-hover:text-[#00E5FF] transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  {cert.credentialId && (
                    <p className="mt-2 text-[11px] font-mono text-[#A4B1C7]/85 truncate">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] font-mono text-[#A4B1C7]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <BadgeCheck className="w-3.5 h-3.5 text-[#7867FF] shrink-0" />
                    <span className="truncate">{cert.category}</span>
                  </span>

                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-gradient-to-r from-[#36BFFA]/15 to-[#7867FF]/15 border border-[#36BFFA]/40 text-[#00E5FF] font-semibold hover:from-[#36BFFA]/30 hover:to-[#7867FF]/30 hover:border-[#00E5FF] transition-all shrink-0"
                  >
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verify</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
