"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";

interface GateModalProps {
  isOpen: boolean;
  onSelectPractice: (practiceKey: string) => void;
  practices: PracticeConfig[];
  settings: SiteSettings;
}

export function GateModal({ isOpen, onSelectPractice, practices, settings }: GateModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-paper p-6 md:p-12 overflow-y-auto"
      >
        {/* Header / Eyebrow */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-rule pb-6 gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-block px-3 py-1 bg-ink text-paper text-xs uppercase tracking-widest font-mono font-medium rounded-full">
              {settings.gateBadge || "Portfolio"}
            </span>
            <span className="font-mono text-xs text-ink-muted tracking-tight">
              {settings.gateEyebrow || "Creative Portfolio · Global"}
            </span>
          </div>
          <div className="font-mono text-xs text-ink-faint">
            {settings.location}
          </div>
        </div>

        {/* Central Gate Message */}
        <div className="my-auto py-12 max-w-5xl mx-auto w-full">
          <div className="mb-4">
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95]">
              {settings.gateHeadline?.map((segment, idx) => (
                <span
                  key={idx}
                  className={segment.accent ? "text-accent underline decoration-accent/40" : "text-ink"}
                >
                  {segment.text}{" "}
                </span>
              ))}
            </h1>
          </div>
          <p className="font-body text-lg sm:text-2xl text-ink-muted max-w-2xl font-normal leading-relaxed mt-4">
            {settings.gateLede || "Pick a practice and the portfolio cuts to it. Different work, different numbers."}
          </p>

          {/* Dual Practice Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {practices.map((practice, idx) => (
              <motion.button
                key={practice.key}
                whileHover={{ scale: 1.015, y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectPractice(practice.key)}
                className="group relative flex flex-col justify-between p-8 rounded-2xl border border-rule bg-paper/60 backdrop-blur-sm hover:border-ink hover:shadow-2xl transition-all duration-300 text-left overflow-hidden"
              >
                {/* Accent top stripe */}
                <div
                  className="absolute top-0 left-0 right-0 h-2 transition-transform duration-300 group-hover:scale-y-125"
                  style={{ backgroundColor: practice.accent }}
                />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span
                      className="font-mono text-2xl font-bold tracking-tight"
                      style={{ color: practice.accent }}
                    >
                      {practice.gateNumber || `0${idx + 1}`}
                    </span>
                    <span
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-rule group-hover:border-ink group-hover:bg-ink group-hover:text-paper transition-all duration-300"
                    >
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3 group-hover:text-accent transition-colors">
                    {practice.gateTitle || practice.name}
                  </h3>

                  <p className="font-body text-base text-ink-muted leading-relaxed">
                    {practice.gateDescription}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-rule-soft flex items-center justify-between font-mono text-xs text-ink-faint">
                  <span>Enter practice</span>
                  <span className="font-semibold group-hover:translate-x-1 transition-transform">
                    View work &rarr;
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Footer info */}
        <div className="border-t border-rule pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-ink-faint gap-2">
          <span>{settings.ownerName}</span>
          <span>Dual Practice Portfolio · Click either option to enter</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
