"use client";

import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";

interface NavbarProps {
  practices: PracticeConfig[];
  activePractice: PracticeConfig;
  onSelectPractice: (key: string) => void;
  onHoverPractice?: (key: string | null) => void;
  onOpenGate: () => void;
  settings: SiteSettings;
}

export function Navbar({
  practices,
  activePractice,
  onSelectPractice,
  onHoverPractice,
  onOpenGate,
  settings,
}: NavbarProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const isDense = practices.length >= 4;

  const handleMouseEnter = (key: string) => {
    setHoveredKey(key);
    onHoverPractice?.(key);
  };

  const handleMouseLeave = () => {
    setHoveredKey(null);
    onHoverPractice?.(null);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-paper/85 border-b border-rule transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 md:py-0 md:h-20 flex flex-wrap md:flex-nowrap items-center justify-between gap-y-2.5 gap-x-3">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 order-1">
          {/* Brand / Logo returns to Opening Gate */}
          <button
            type="button"
            onClick={onOpenGate}
            title="Return to opening practice selector"
            className="group flex items-baseline gap-2 font-display text-lg sm:text-2xl font-bold tracking-tight text-ink hover:text-accent transition-colors"
          >
            <span>{settings.ownerName.split(" ")[0]}</span>
            <span
              className="inline-block w-2.5 h-2.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: activePractice.accent }}
            />
          </button>

          {/* Gate Reset Button */}
          <button
            type="button"
            onClick={onOpenGate}
            title="Switch practice via full-screen Gate"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-rule-mid hover:border-ink text-xs font-mono text-ink-muted hover:text-ink transition-all"
          >
            <Compass className="w-3.5 h-3.5" />
            <span className={isDense ? "hidden xl:inline" : "hidden sm:inline"}>Practices</span>
          </button>
        </div>

        {/* Practice Toggle Switcher in Navbar */}
        <div className="w-full md:w-auto flex justify-center order-3 md:order-2">
          <div
            className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-0.5 p-1 rounded-2xl sm:rounded-full bg-ink/5 border border-rule max-w-full"
            onMouseLeave={handleMouseLeave}
          >
            {practices.map((p) => {
              const isActive = p.key === activePractice.key;
              const isHovered = hoveredKey === p.key;
              const isHighlighted = isHovered || (isActive && !hoveredKey);

              return (
                <button
                  key={p.key}
                  type="button"
                  onMouseEnter={() => handleMouseEnter(p.key)}
                  onFocus={() => handleMouseEnter(p.key)}
                  onBlur={handleMouseLeave}
                  onClick={() => onSelectPractice(p.key)}
                  className={`relative py-1.5 rounded-full font-mono font-medium whitespace-nowrap transition-colors duration-300 ${
                    isDense
                      ? "px-2 sm:px-2.5 lg:px-3 xl:px-3.5 text-[10.5px] lg:text-[11px] xl:text-xs"
                      : "px-2.5 sm:px-3.5 lg:px-4 text-[11px] sm:text-xs"
                  } ${
                    isHighlighted ? "text-white" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {isHighlighted && (
                    <motion.div
                      layoutId="activePracticeNavbar"
                      className="absolute inset-0 rounded-full shadow-sm"
                      style={{ backgroundColor: p.accent }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isHighlighted ? "bg-white" : ""
                      }`}
                      style={!isHighlighted ? { backgroundColor: p.accent } : undefined}
                    />
                    <span>{p.gateTitle || p.name}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nav Links & CTA */}
        <div className="flex items-center gap-4 sm:gap-5 shrink-0 order-2 md:order-3">
          <nav
            className={`${
              isDense ? "hidden xl:flex gap-5" : "hidden lg:flex gap-6"
            } items-center font-mono text-xs text-ink-muted`}
          >
            {settings.navLinks?.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="hover:text-ink transition-colors hover:underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <motion.a
            href={settings.calendarUrl || "#contact"}
            target={settings.calendarUrl.startsWith("http") ? "_blank" : "_self"}
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-mono text-[11px] sm:text-xs font-semibold tracking-tight text-white transition-shadow duration-300 hover:shadow-lg"
            style={{ backgroundColor: activePractice.accent }}
          >
            <span>{settings.navCtaLabel || "Book a call"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </div>

      {/* Tactile Spring Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left"
        style={{ scaleX, backgroundColor: activePractice.accent }}
      />
    </header>
  );
}
