"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench, Layers, CheckCircle2 } from "lucide-react";
import { PracticeConfig } from "@/types/portfolio";
import { ToolLogo, getToolMeta } from "./ToolLogo";
import { ReactiveCard } from "./ReactiveCard";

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
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-3xl">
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

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rule bg-ink/[0.03] font-mono text-xs text-ink-muted shrink-0 self-start sm:self-end">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: practice.accent }}
            />
            <span>
              {tools.length} Tools · {skills.length} Skills
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Tools Column (Brand Logos + Role Labels inside Reactive Cards) */}
          {tools.length > 0 && (
            <motion.div
              key={`tools-${practice.key}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-rule bg-paper/75 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: practice.accent }}
                  >
                    <Wrench className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">
                    {practice.toolsLabel || "Tools & Software"}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tools.map((tool, idx) => {
                  const meta = getToolMeta(tool, practice.accent);
                  return (
                    <ReactiveCard
                      key={`${tool}-${idx}`}
                      accent={practice.accent}
                      hoverY={-3}
                      className="p-3.5 rounded-2xl border border-rule bg-paper/90 hover:border-ink/40 hover:shadow-md flex items-center gap-3.5 transition-all"
                    >
                      <ToolLogo name={tool} accent={practice.accent} size="md" />
                      <div className="min-w-0 relative z-10">
                        <div className="font-display text-sm sm:text-base font-bold text-ink truncate group-hover:text-accent transition-colors">
                          {tool}
                        </div>
                        <div className="font-mono text-[10px] sm:text-[11px] text-ink-faint truncate">
                          {meta.role}
                        </div>
                      </div>
                    </ReactiveCard>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Core Skills Column (Tactile Kinetic Capability Cards) */}
          {skills.length > 0 && (
            <motion.div
              key={`skills-${practice.key}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className={`${
                tools.length > 0 ? "lg:col-span-5" : "lg:col-span-12"
              } p-6 sm:p-8 rounded-3xl border border-rule bg-ink/[0.025]`}
            >
              <div className="flex items-center gap-2.5 mb-6">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-rule bg-paper shrink-0"
                  style={{ color: practice.accent }}
                >
                  <Layers className="w-4 h-4" />
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">
                  {practice.skillsLabel || "Core Skills"}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {skills.map((skill, idx) => (
                  <ReactiveCard
                    key={`${skill}-${idx}`}
                    accent={practice.accent}
                    hoverY={-2}
                    className="px-4 py-3 rounded-xl border border-rule-mid bg-paper/95 hover:border-ink/40 flex items-center justify-between gap-3 transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 relative z-10">
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: practice.accent }}
                      />
                      <span className="font-mono text-xs sm:text-sm font-semibold text-ink truncate">
                        {skill}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[10px] text-ink-faint opacity-60 group-hover:opacity-100 shrink-0 relative z-10"
                    >
                      0{idx + 1}
                    </span>
                  </ReactiveCard>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
