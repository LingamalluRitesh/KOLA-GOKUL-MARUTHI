"use client";

import React from "react";
import { motion } from "framer-motion";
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
  // Find alternative practice
  const otherPractice = allPractices.find((p) => p.key !== currentPractice.key) || allPractices[0];

  const handleSwitch = () => {
    onSwitchPractice(otherPractice.key);
    // Smooth scroll to work section after a tiny delay for visual punch
    setTimeout(() => {
      const el = document.getElementById("work");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <section className="py-16 sm:py-20 border-t border-rule bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-8 sm:p-12 lg:p-16 rounded-3xl border border-rule overflow-hidden bg-ink/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Decorative colored glow in corner */}
          <div
            className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full blur-3xl opacity-15 pointer-events-none"
            style={{ backgroundColor: otherPractice.accent }}
          />

          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-4 h-4 text-ink-muted animate-spin-slow" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Explore Alternate Practice
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight leading-tight">
              {currentPractice.crossSellHeading || `Need ${otherPractice.name} work instead?`}
            </h3>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSwitch}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-mono text-sm font-bold tracking-tight text-paper shadow-xl transition-all shrink-0"
            style={{ backgroundColor: otherPractice.accent }}
          >
            <span>{currentPractice.crossSellButton || `Switch to ${otherPractice.name}`}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
