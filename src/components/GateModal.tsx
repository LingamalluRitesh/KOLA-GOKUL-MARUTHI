"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";
import { PortraitStage3D } from "./PortraitStage3D";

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
  cine: "#E4D7C1",
};

export function GateModal({
  isOpen,
  onSelectPractice,
  practices,
  settings,
}: GateModalProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  if (!isOpen) return null;

  const hoveredPractice = practices.find((p) => p.key === hoveredKey) || null;
  const activeBg = hoveredPractice
    ? hoveredPractice.hoverBg || DEFAULT_HOVER_BG[hoveredPractice.key] || "#D5D9E6"
    : "#E1DDD3";
  const shapeAccent = hoveredPractice ? hoveredPractice.accent : "#141311";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <AnimatePresence initial={false}>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ backgroundColor: activeBg }}
        className="min-h-[100dvh] w-full max-w-full relative z-[100] flex flex-col justify-between overflow-x-hidden transition-colors duration-500 ease-out"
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

          {/* Bottom-left circle overlapping divider above option 01 (desktop only so it never overlaps mobile stacked rows) */}
          <div
            className="hidden md:block absolute left-[3.5%] bottom-[132px] lg:bottom-[152px] w-16 h-16 rounded-full transition-all duration-500"
            style={{
              backgroundColor: shapeAccent,
              opacity: hoveredPractice ? 0.42 : 0.14,
            }}
          />

          {/* Bottom-right soft circle accent */}
          <div
            className="hidden md:block absolute -right-6 bottom-0 w-24 h-24 rounded-full transition-all duration-500"
            style={{
              backgroundColor: shapeAccent,
              opacity: hoveredPractice ? 0.22 : 0.12,
            }}
          />
        </div>

        {/* Top Header Bar */}
        <header className="relative z-20 flex items-center justify-between px-4 sm:px-8 lg:px-10 h-14 sm:h-16 border-b border-rule shrink-0 gap-3 w-full max-w-full">
          <div className="font-display text-sm sm:text-lg font-bold tracking-tight text-ink truncate min-w-0">
            {settings.ownerName || settings.siteName}
          </div>
          <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-ink-muted shrink-0">
            {settings.gateBadge || "Portfolio"}
          </div>
        </header>

        {/* Main Hero Split Area (Clean Grid on all viewports: ZERO text/photo overlap) */}
        <div className="relative flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-16 pt-6 sm:pt-10 pb-0 grid grid-cols-1 md:grid-cols-12 items-center md:items-end gap-4 md:gap-8">
          {/* Left Editorial Headline Block */}
          <div className="md:col-span-7 relative z-20 pb-2 md:pb-12 md:self-center min-w-0 w-full">
            <div className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ink-muted mb-3 sm:mb-5 break-words leading-relaxed">
              {settings.gateEyebrow}
            </div>

            <h1 className="font-display text-[2.25rem] sm:text-5xl md:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] font-extrabold tracking-[-0.03em] leading-[0.96] text-ink break-words">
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

            <p className="font-body text-sm sm:text-base lg:text-lg text-ink-muted max-w-md mt-4 sm:mt-6 leading-relaxed">
              {settings.gateLede ||
                "Pick a practice and the site cuts to it. Different work, different numbers."}
            </p>
          </div>

          {/* Right Blended 3D Pointer-Reactive Side-Profile Portrait (Photo 2, clean dedicated column) */}
          {settings.gateImage?.url && (
            <div className="md:col-span-5 pointer-events-none relative flex items-end justify-center md:justify-end self-end z-10 h-[180px] sm:h-[225px] md:h-[290px] lg:h-[360px] xl:h-[400px] min-w-0 w-full">
              <PortraitStage3D
                src={settings.gateImage.url}
                alt={settings.gateImage.alt || settings.ownerName}
                accent={hoveredPractice ? hoveredPractice.accent : "#8C877D"}
                accentDeep={hoveredPractice?.accentDeep}
                accentLift={hoveredPractice?.accentLift}
                pointerX={pointerX}
                pointerY={pointerY}
                variant="gate"
                objectPosition={settings.gateImage.position || "50% 15%"}
                className="w-full h-full"
              />
            </div>
          )}
        </div>

        {/* Bottom Docked Multi-Practice Selection Strip */}
        <div
          className={`relative z-30 w-full border-t border-rule grid grid-cols-1 ${
            practices.length >= 4
              ? "md:grid-cols-2 lg:grid-cols-4"
              : practices.length === 3
              ? "md:grid-cols-3"
              : practices.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-1"
          } shrink-0`}
        >
          {practices.map((practice, idx) => {
            const isHovered = hoveredKey === practice.key;
            const gridBorderClasses =
              practices.length >= 4
                ? "border-b border-rule last:border-b-0 md:odd:border-r md:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
                : "border-b border-rule last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0";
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
                className={`group relative flex items-center justify-between gap-3 px-5 sm:px-6 lg:px-7 py-5 sm:py-6 md:py-7 text-left transition-colors duration-300 ease-out focus:outline-none ${gridBorderClasses}`}
              >
                <div className="min-w-0 pr-1">
                  <div className="flex items-baseline gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[11px] font-semibold transition-colors duration-300 shrink-0 ${
                        isHovered ? "text-white/75" : ""
                      }`}
                      style={!isHovered ? { color: practice.accent } : undefined}
                    >
                      {practice.gateNumber || `0${idx + 1}`}
                    </span>

                    <h2
                      className={`font-display text-xl sm:text-2xl lg:text-[1.45rem] xl:text-[1.65rem] font-extrabold tracking-tight leading-tight transition-colors duration-300 ${
                        isHovered ? "text-white" : "text-ink"
                      }`}
                    >
                      {practice.gateTitle || practice.name}
                    </h2>
                  </div>

                  <p
                    className={`font-body text-xs sm:text-[13px] leading-relaxed transition-colors duration-300 ${
                      isHovered ? "text-white/90" : "text-ink-muted"
                    }`}
                  >
                    {practice.gateDescription}
                  </p>
                </div>

                {/* Circular Arrow Trigger */}
                <span
                  className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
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
