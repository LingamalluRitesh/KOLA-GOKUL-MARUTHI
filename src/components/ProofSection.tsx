"use client";

import React from "react";
import { CheckCircle2, Quote, ShieldCheck } from "lucide-react";
import { PracticeConfig, TestimonialItem } from "@/types/portfolio";
import { ReactiveCard } from "./ReactiveCard";

interface ProofSectionProps {
  practice: PracticeConfig;
  testimonials?: TestimonialItem[];
}

export function ProofSection({ practice, testimonials = [] }: ProofSectionProps) {
  return (
    <section id="working" className="py-20 sm:py-28 border-t border-rule bg-ink/[0.015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: practice.accent }}
            />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Production Process & Guarantees
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink leading-[1.05] break-words">
            {practice.workingHeading || "Remote, on your timezone, with the boring parts already solved."}
          </h2>
        </div>

        {/* 3 Step Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-20">
          {practice.processSteps?.map((step, idx) => (
            <ReactiveCard
              key={idx}
              accent={practice.accent}
              hoverY={-5}
              className="p-8 rounded-2xl border border-rule bg-paper flex flex-col justify-between hover:border-ink hover:shadow-lg transition-colors"
            >
              <div className="relative z-10">
                <span
                  className="font-display text-5xl sm:text-6xl font-black block mb-6 transition-all opacity-35 group-hover:opacity-100 group-hover:translate-x-1"
                  style={{ color: practice.accent }}
                >
                  {step.number || `0${idx + 1}`}
                </span>

                <h3 className="font-display text-2xl font-bold text-ink mb-3 leading-snug">
                  {step.title}
                </h3>

                <p className="font-body text-base text-ink-muted leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="relative z-10 mt-8 pt-4 border-t border-rule-soft flex items-center gap-2 font-mono text-xs text-ink-faint">
                <CheckCircle2 className="w-4 h-4" style={{ color: practice.accent }} />
                <span>Phase {idx + 1} Pipeline</span>
              </div>
            </ReactiveCard>
          ))}
        </div>

        {/* Facts & Guarantees Table Grid */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="w-4 h-4" style={{ color: practice.accent }} />
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Standard Operating Guarantees
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practice.facts?.map((fact, idx) => (
              <ReactiveCard
                key={idx}
                accent={practice.accent}
                hoverY={-4}
                className="p-6 rounded-2xl border border-rule hover:border-ink/40 bg-paper flex flex-col justify-between hover:shadow-md transition-colors"
              >
                <div className="relative z-10">
                  <div className="font-mono text-xs text-ink-faint uppercase tracking-wider mb-2">
                    {fact.label}
                  </div>
                  <div
                    className="font-display text-2xl font-bold tracking-tight text-ink mb-3"
                    style={{ color: idx === 0 ? practice.accent : undefined }}
                  >
                    {fact.value}
                  </div>
                </div>
                <p className="relative z-10 font-body text-xs text-ink-muted leading-relaxed pt-3 border-t border-rule-soft">
                  {fact.note}
                </p>
              </ReactiveCard>
            ))}
          </div>
        </div>

        {/* Client Testimonials Carousel / Grid */}
        {testimonials && testimonials.length > 0 && (
          <div className="pt-12 border-t border-rule">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="p-8 sm:p-10 rounded-2xl border border-rule bg-paper/60 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden"
                >
                  <Quote
                    className="w-12 h-12 absolute top-6 right-6 opacity-10"
                    style={{ color: practice.accent }}
                  />

                  <p className="font-body text-lg sm:text-xl text-ink font-normal italic leading-relaxed mb-6 relative z-10">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-rule-soft">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-paper text-sm"
                      style={{ backgroundColor: practice.accent }}
                    >
                      {t.clientName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-display font-bold text-ink text-sm">
                        {t.clientName}
                      </div>
                      <div className="font-mono text-xs text-ink-muted">
                        {t.role} · {t.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
