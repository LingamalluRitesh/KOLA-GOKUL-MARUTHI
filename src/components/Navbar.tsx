"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";

interface NavbarProps {
  practices: PracticeConfig[];
  activePractice: PracticeConfig;
  onSelectPractice: (key: string) => void;
  onOpenGate: () => void;
  settings: SiteSettings;
}

export function Navbar({
  practices,
  activePractice,
  onSelectPractice,
  onOpenGate,
  settings,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-paper/85 border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="group flex items-baseline gap-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink hover:text-accent transition-colors"
          >
            <span>{settings.ownerName.split(" ")[0]}</span>
            <span
              className="inline-block w-2.5 h-2.5 rounded-full transition-colors"
              style={{ backgroundColor: activePractice.accent }}
            />
          </a>

          {/* Gate Reset Button */}
          <button
            onClick={onOpenGate}
            title="Switch practice via Gate"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-rule-mid hover:border-ink text-xs font-mono text-ink-muted hover:text-ink transition-all"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Practices</span>
          </button>
        </div>

        {/* Practice Toggle Switcher in Navbar */}
        <div className="flex items-center p-1 rounded-full bg-ink/5 border border-rule">
          {practices.map((p) => {
            const isActive = p.key === activePractice.key;
            return (
              <button
                key={p.key}
                onClick={() => onSelectPractice(p.key)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-300 ${
                  isActive ? "text-paper" : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePracticeNavbar"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: p.accent }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? "bg-paper" : "bg-ink/30"
                    }`}
                  />
                  {p.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Nav Links & CTA */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden lg:flex items-center gap-6 font-mono text-xs text-ink-muted">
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

          <a
            href={settings.calendarUrl || "#contact"}
            target={settings.calendarUrl.startsWith("http") ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs font-semibold tracking-tight text-paper transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{ backgroundColor: activePractice.accent }}
          >
            <span>{settings.navCtaLabel || "Book a call"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
