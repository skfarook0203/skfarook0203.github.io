"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  Lock,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  PYTHON_MINI_PROJECTS,
  type FeaturedProject,
} from "@/data/portfolio";

function FeaturedProjectCard({
  project,
  index,
}: {
  project: FeaturedProject;
  index: number;
}) {
  const [expanded, setExpanded] = useState(project.featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
        index % 2 === 0 ? "floating-block" : "floating-block-alt"
      } ${
        project.featured
          ? "glass-card-glow hover:border-[#00E5FF]/45"
          : "glass-card hover:border-[#36BFFA]/35"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#36BFFA]/10 border border-[#36BFFA]/25 text-xs font-mono text-[#00E5FF]">
          {project.featured && <Sparkles className="w-3.5 h-3.5" />}
          <span>{project.roleBadge}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#050816]/80 border border-white/10 text-xs font-mono text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors"
            >
              {project.repoVisibility === "Private" ? (
                <Lock className="w-3.5 h-3.5 text-[#7867FF]" />
              ) : (
                <ExternalLink className="w-3.5 h-3.5" />
              )}
              <span>
                {project.repoVisibility === "Private"
                  ? "Private Repo"
                  : "Repository"}
              </span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#050816]/80 border border-[#36BFFA]/25 text-xs font-mono text-[#36BFFA] hover:border-[#00E5FF] transition-colors"
          >
            <span>{expanded ? "Hide Details" : "Inspect Details"}</span>
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      <h3 className="text-2xl sm:text-3xl font-bold text-[#F4F7FF]">
        {project.title}
      </h3>
      <p className="mt-1 text-sm sm:text-base font-medium text-[#36BFFA]">
        {project.subtitle}
      </p>

      <p className="mt-4 text-sm sm:text-base text-[#A4B1C7] leading-relaxed">
        {project.description}
      </p>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.25 }}
          className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-7 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#00E5FF]">
              Implementation
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#F4F7FF]/90 leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#36BFFA] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#7867FF]">
              Impact &amp; Scope
            </h4>
            <div className="p-4 rounded-xl bg-[#050816]/70 border border-[#7867FF]/20 text-sm text-[#A4B1C7] leading-relaxed">
              {project.impact}
            </div>
          </div>
        </motion.div>
      )}

      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#050816]/85 border border-[#36BFFA]/20 text-[#F4F7FF]/85"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#36BFFA]">
            <FolderGit2 className="w-3.5 h-3.5" />
            Engineering &amp; Prototypes
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F7FF]">
            SELECTED PROJECTS
          </h2>
        </motion.div>

        <div className="space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>

        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#7867FF]">
                <Terminal className="w-3.5 h-3.5" />
                Desktop Utilities · OIBSIP
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#F4F7FF]">
                Python Mini-Projects
              </h3>
            </div>
            <a
              href="https://github.com/skfarook0203/OIBSIP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#36BFFA] hover:text-[#00E5FF] transition-colors"
            >
              <span>View OIBSIP Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PYTHON_MINI_PROJECTS.map((mini, idx) => (
              <motion.article
                key={mini.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`glass-card rounded-2xl p-6 flex flex-col justify-between hover:border-[#36BFFA]/35 transition-all duration-300 ${
                  idx % 3 === 0
                    ? "floating-block"
                    : idx % 3 === 1
                      ? "floating-block-alt"
                      : "floating-block-subtle"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-lg font-semibold text-[#F4F7FF]">
                      {mini.title}
                    </h4>
                    <a
                      href={mini.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${mini.title} repository`}
                      className="p-2 rounded-lg bg-[#050816]/80 border border-white/10 text-[#A4B1C7] hover:text-[#00E5FF] hover:border-[#36BFFA]/40 transition-colors shrink-0"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="mt-3 text-sm text-[#A4B1C7] leading-relaxed">
                    {mini.description}
                  </p>

                  <p className="mt-3 text-xs text-[#F4F7FF]/80 leading-relaxed">
                    <span className="font-mono text-[#36BFFA]">Impact: </span>
                    {mini.impact}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {mini.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#050816]/80 border border-white/10 text-[#A4B1C7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
