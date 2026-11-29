"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";
import { withBasePath } from "@/lib/utils";

interface GateModalProps {
  isOpen: boolean;
  onSelectPractice: (practiceKey: string) => void;
  practices: PracticeConfig[];
  settings: SiteSettings;
}

const DEFAULT_HOVER_BG: Record<string, string> = {
  mg: "#C6D0EB",
  ai: "#DBC7C9",
  ve: "#C6DAD1",
};

export function GateModal({
  isOpen,
  onSelectPractice,
  practices,
  settings,
}: GateModalProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const hoveredPractice = practices.find((p) => p.key === hoveredKey) || null;
  const activeBg = hoveredPractice
    ? hoveredPractice.hoverBg || DEFAULT_HOVER_BG[hoveredPractice.key] || "#D5D9E6"
    : "#E1DDD3";
  const shapeAccent = hoveredPractice ? hoveredPractice.accent : "#141311";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ backgroundColor: activeBg }}
        className="fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto overflow-x-hidden transition-colors duration-500 ease-out"
      >
        {/* Decorative Geometric Background Shapes (morph color on option hover) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {/* Top-left vertical accent bar passing across top rule */}
          <div
            className="absolute left-[3%] top-0 w-10 sm:w-14 h-36 sm:h-48 transition-all duration-500"
            style={{
              backgroundColor: shapeAccent,
              opacity: hoveredPractice ? 0.52 : 0.14,
            }}
          />

          {/* Top-left-center small tilted dark shard triangle */}
          <svg
            className="absolute left-[18.5%] -top-1 w-8 h-8 transition-all duration-500"
            viewBox="0 0 40 40"
          >
            <polygon
              points="4,0 38,6 16,32"
              fill={hoveredPractice ? hoveredPractice.accentDeep || shapeAccent : "#141311"}
              opacity={hoveredPractice ? 0.45 : 0.35}
            />
          </svg>

          {/* Top-center directional arrow */}
          <svg
            className="hidden sm:block absolute top-[20px] left-1/2 -translate-x-1/2 w-28 h-6 transition-all duration-500"
            viewBox="0 0 120 24"
            fill="none"
          >
            <line
              x1="4"
              y1="12"
              x2="110"
              y2="12"
              stroke={shapeAccent}
              strokeWidth="1.4"
              opacity={hoveredPractice ? 0.55 : 0.15}
            />
            <polyline
              points="100,6 112,12 100,18"
              stroke={shapeAccent}
              strokeWidth="1.4"
              fill="none"
              opacity={hoveredPractice ? 0.55 : 0.15}
            />
          </svg>

          {/* Top-right large triangle */}
          <svg
            className="absolute right-[7%] top-[10%] w-20 h-20 sm:w-28 sm:h-28 transition-all duration-500"
            viewBox="0 0 100 100"
          >
            <polygon
              points="46,8 92,88 8,86"
              fill={shapeAccent}
              opacity={hoveredPractice ? 0.55 : 0.15}
            />
          </svg>

          {/* Left dot matrix pattern */}
          <div
            className="hidden sm:grid absolute left-0 top-[29%] grid-cols-12 gap-2.5 p-2 transition-opacity duration-500"
            style={{ opacity: hoveredPractice ? 0.35 : 0.18 }}
          >
            {Array.from({ length: 72 }).map((_, i) => (
              <span
                key={i}
                className="w-[2.5px] h-[2.5px] rounded-full transition-colors duration-500"
                style={{ backgroundColor: shapeAccent }}
              />
            ))}
          </div>

          {/* Right dot matrix pattern + play triangle */}
          <div className="hidden sm:block absolute right-[2%] top-[52%]">
            <svg
              className="w-3.5 h-3.5 -ml-2 mb-1 transition-all duration-500"
              viewBox="0 0 16 16"
            >
              <polygon
                points="2,2 14,8 2,14"
                fill={shapeAccent}
                opacity={hoveredPractice ? 0.8 : 0.25}
              />
            </svg>
            <div
              className="grid grid-cols-6 gap-2.5 transition-opacity duration-500"
              style={{ opacity: hoveredPractice ? 0.38 : 0.2 }}
            >
              {Array.from({ length: 60 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[2.5px] h-[2.5px] rounded-full transition-colors duration-500"
                  style={{ backgroundColor: shapeAccent }}
                />
              ))}
            </div>
          </div>

          {/* Bottom-left circle overlapping divider above option 01 */}
          <div
            className="absolute left-[3.5%] bottom-[132px] md:bottom-[152px] w-16 h-16 rounded-full transition-all duration-500"
            style={{
              backgroundColor: shapeAccent,
              opacity: hoveredPractice ? 0.42 : 0.14,
            }}
          />

          {/* Bottom-right soft circle accent */}
          <div
            className="absolute -right-6 bottom-0 w-24 h-24 rounded-full transition-all duration-500"
            style={{
              backgroundColor: shapeAccent,
              opacity: hoveredPractice ? 0.22 : 0.12,
            }}
          />
        </div>

        {/* Top Header Bar */}
        <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 h-14 sm:h-16 border-b border-rule shrink-0">
          <div className="font-display text-base sm:text-lg font-bold tracking-tight text-ink">
            {settings.ownerName || settings.siteName}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            {settings.gateBadge || "Portfolio"}
          </div>
        </header>

        {/* Main Hero Split Area */}
        <div className="relative flex-1 flex items-center w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 pt-8 sm:pt-12 pb-6 min-h-[340px]">
          {/* Left Editorial Headline Block (Strictly ABOVE portrait: z-20) */}
          <div className="relative z-20 max-w-xl lg:max-w-2xl">
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ink-muted mb-4 sm:mb-5">
              {settings.gateEyebrow}
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[5rem] font-extrabold tracking-[-0.03em] leading-[0.94] text-ink">
              {settings.gateHeadline?.map((segment, idx) => (
                <span
                  key={idx}
                  className="block"
                  style={
                    segment.accent && hoveredPractice
                      ? { color: hoveredPractice.accent }
                      : undefined
                  }
                >
                  {segment.text}
                </span>
              ))}
            </h1>

            <p className="font-body text-sm sm:text-lg text-ink-muted max-w-md mt-5 sm:mt-6 leading-relaxed">
              {settings.gateLede ||
                "Pick a practice and the site cuts to it. Different work, different numbers."}
            </p>
          </div>

          {/* Right Blended Portrait (Reduced size, cleanly behind text z-10) */}
          {settings.gateImage?.url && (
            <div className="pointer-events-none flex items-end justify-end absolute right-2 sm:right-[4%] lg:right-[7%] bottom-0 z-10 h-[210px] sm:h-[290px] md:h-[360px] lg:h-[420px] xl:h-[460px] opacity-90 sm:opacity-100">
              {/* Soft color-matched ambient glow behind subject */}
              <div
                className="absolute inset-x-6 bottom-4 top-10 rounded-full blur-3xl transition-colors duration-500 -z-10 opacity-25"
                style={{
                  backgroundColor: hoveredPractice ? hoveredPractice.accent : "#8C877D",
                }}
              />
              <img
                src={withBasePath(settings.gateImage.url)}
                alt={settings.gateImage.alt || settings.ownerName}
                className="h-full w-auto object-contain object-bottom select-none contrast-[1.03] saturate-[0.94] transition-all duration-500"
                style={{
                  objectPosition: settings.gateImage.position || "50% 15%",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                }}
              />
            </div>
          )}
        </div>

        {/* Bottom Docked 3-Option Selection Strip */}
        <div
          className={`relative z-30 w-full border-t border-rule grid grid-cols-1 ${
            practices.length === 3
              ? "md:grid-cols-3"
              : practices.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
          } divide-y md:divide-y-0 md:divide-x divide-rule shrink-0`}
        >
          {practices.map((practice, idx) => {
            const isHovered = hoveredKey === practice.key;
            return (
              <button
                key={practice.key}
                type="button"
                onMouseEnter={() => setHoveredKey(practice.key)}
                onMouseLeave={() => setHoveredKey(null)}
                onFocus={() => setHoveredKey(practice.key)}
                onBlur={() => setHoveredKey(null)}
                onClick={() => onSelectPractice(practice.key)}
                style={{
                  backgroundColor: isHovered ? practice.accent : "transparent",
                }}
                className="group relative flex items-center justify-between gap-4 px-6 sm:px-8 lg:px-10 py-7 sm:py-9 text-left transition-colors duration-300 ease-out focus:outline-none"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-baseline gap-2.5 mb-2">
                    <span
                      className={`font-mono text-[11px] font-semibold transition-colors duration-300 ${
                        isHovered ? "text-white/75" : ""
                      }`}
                      style={!isHovered ? { color: practice.accent } : undefined}
                    >
                      {practice.gateNumber || `0${idx + 1}`}
                    </span>

                    <h2
                      className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors duration-300 ${
                        isHovered ? "text-white" : "text-ink"
                      }`}
                    >
                      {practice.gateTitle || practice.name}
                    </h2>
                  </div>

                  <p
                    className={`font-body text-xs sm:text-sm leading-relaxed max-w-sm transition-colors duration-300 ${
                      isHovered ? "text-white/90" : "text-ink-muted"
                    }`}
                  >
                    {practice.gateDescription}
                  </p>
                </div>

                {/* Circular Arrow Trigger */}
                <span
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isHovered
                      ? "border-white/45 text-white translate-x-1"
                      : "border-ink/20 text-ink"
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
