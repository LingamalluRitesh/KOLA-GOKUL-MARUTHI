"use client";

import React, { useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import { PracticeConfig } from "@/types/portfolio";

interface CrossSellSectionProps {
  currentPractice: PracticeConfig;
  allPractices: PracticeConfig[];
  onSwitchPractice: (key: string) => void;
}

export function CrossSellSection({
  currentPractice,
  allPractices,
  onSwitchPractice,
}: CrossSellSectionProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  // Show all other practices (2 alternate disciplines when 3 total practices exist)
  const otherPractices = allPractices.filter((p) => p.key !== currentPractice.key);

  const handleSwitch = (targetKey: string) => {
    onSwitchPractice(targetKey);
    setTimeout(() => {
      const el = document.getElementById("work");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  if (otherPractices.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 border-t border-rule bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw className="w-4 h-4 text-ink-muted animate-spin-slow" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              Explore Other Practices
            </span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight leading-tight max-w-3xl">
            {currentPractice.crossSellHeading || "Looking for a different creative practice?"}
          </h3>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            otherPractices.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {otherPractices.map((other) => {
            const isHovered = hoveredKey === other.key;
            return (
              <button
                key={other.key}
                type="button"
                onMouseEnter={() => setHoveredKey(other.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => handleSwitch(other.key)}
                style={{
                  backgroundColor: isHovered ? other.accent : "transparent",
                }}
                className="group relative p-6 sm:p-7 rounded-2xl border border-rule text-left flex items-center justify-between gap-4 transition-all duration-300 hover:shadow-xl overflow-hidden"
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span
                      className={`font-mono text-xs font-semibold transition-colors shrink-0 ${
                        isHovered ? "text-white/80" : ""
                      }`}
                      style={!isHovered ? { color: other.accent } : undefined}
                    >
                      {other.gateNumber}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-snug transition-colors ${
                        isHovered ? "text-white" : "text-ink"
                      }`}
                    >
                      {other.gateTitle || other.name}
                    </span>
                  </div>
                  <p
                    className={`font-body text-sm leading-relaxed transition-colors ${
                      isHovered ? "text-white/90" : "text-ink-muted"
                    }`}
                  >
                    {other.gateDescription}
                  </p>
                </div>

                <span
                  className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isHovered
                      ? "border-white/50 text-white translate-x-1"
                      : "border-ink/20 text-ink"
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
