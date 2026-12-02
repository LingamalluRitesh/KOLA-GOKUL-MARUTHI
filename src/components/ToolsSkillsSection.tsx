"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench, Layers } from "lucide-react";
import { PracticeConfig } from "@/types/portfolio";

interface ToolsSkillsSectionProps {
  practice: PracticeConfig;
}

export function ToolsSkillsSection({ practice }: ToolsSkillsSectionProps) {
  const tools = practice.tools || [];
  const skills = practice.skills || [];

  if (tools.length === 0 && skills.length === 0) return null;

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-rule bg-paper scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: practice.accent }}
            />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Tools &amp; Skills · {practice.name}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink leading-[1.08] break-words">
            Stack, software &amp; core capabilities.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Tools Column */}
          {tools.length > 0 && (
            <motion.div
              key={`tools-${practice.key}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35 }}
              className="p-6 sm:p-8 rounded-2xl border border-rule bg-paper/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: practice.accent }}
                  >
                    <Wrench className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">
                    {practice.toolsLabel || "Tools & Software"}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {tools.map((tool, idx) => (
                    <span
                      key={`${tool}-${idx}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-rule bg-ink/[0.03] font-mono text-xs sm:text-sm font-medium text-ink"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: practice.accent }}
                      />
                      <span>{tool}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Skills Column */}
          {skills.length > 0 && (
            <motion.div
              key={`skills-${practice.key}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="p-6 sm:p-8 rounded-2xl border border-rule bg-ink/[0.02] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center border border-rule bg-paper shrink-0"
                    style={{ color: practice.accent }}
                  >
                    <Layers className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">
                    {practice.skillsLabel || "Core Skills"}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill, idx) => (
                    <span
                      key={`${skill}-${idx}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-rule-mid bg-paper font-mono text-xs sm:text-sm font-semibold text-ink"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: practice.accentDeep || practice.accent }}
                      />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
