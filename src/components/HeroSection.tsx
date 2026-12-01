"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Calendar, Sparkles } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";
import { ClientMarquee } from "./ClientMarquee";
import { withBasePath } from "@/lib/utils";

interface HeroSectionProps {
  practice: PracticeConfig;
  settings: SiteSettings;
}

export function HeroSection({ practice, settings }: HeroSectionProps) {
  const heroPortraitUrl = practice.heroImage?.url || "/images/hero-portrait.png";

  return (
    <section id="top" className="relative pt-8 sm:pt-14 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Pills */}
        <motion.div
          key={`eyebrows-${practice.key}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-2 mb-6 sm:mb-8"
        >
          <div className="flex flex-wrap items-center gap-2">
            {practice.heroEyebrow?.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium border border-rule bg-paper/60 backdrop-blur-sm text-ink-muted"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: practice.accent }}
                />
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-ink-faint shrink-0">
            <Sparkles className="w-3.5 h-3.5" style={{ color: practice.accent }} />
            {practice.name} Mode Active
          </span>
        </motion.div>

        {/* Main Hero Split Grid (Clean Responsive Columns: ZERO text/photo overlap across mobile, tablet & PC) */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-8 lg:gap-10">
          {/* Headline & CTA Stack */}
          <div className="md:col-span-7 lg:col-span-8 pb-2 md:pb-10 relative z-20 min-w-0">
            <motion.h1
              key={`headline-${practice.key}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl sm:text-6xl md:text-5xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[0.94] text-ink break-words"
            >
              {practice.heroHeadline?.map((segment, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && " "}
                  <span
                    className={segment.accent ? "transition-colors duration-500" : ""}
                    style={segment.accent ? { color: practice.accent } : undefined}
                  >
                    {segment.text}
                  </span>
                </React.Fragment>
              ))}
            </motion.h1>

            <motion.p
              key={`sub-${practice.key}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-base sm:text-xl lg:text-2xl text-ink-muted max-w-2xl mt-6 font-normal leading-relaxed"
            >
              {practice.heroSub}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              key={`cta-${practice.key}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8"
            >
              <a
                href={settings.calendarUrl || "#contact"}
                target={settings.calendarUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-tight text-paper transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
                style={{ backgroundColor: practice.accent }}
              >
                <Calendar className="w-4 h-4" />
                <span>{practice.ctaPrimary || "Book a 15 min call"}</span>
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-tight border border-rule hover:border-ink bg-paper/75 backdrop-blur-sm hover:bg-ink hover:text-paper transition-all duration-300"
              >
                <span>{practice.ctaSecondary || "See the work"}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Blended Portrait (Photo 1 in all 3 sections, dedicated column flush above metrics border) */}
          {heroPortraitUrl && (
            <motion.div
              key={`portrait-${practice.key}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="md:col-span-5 lg:col-span-4 pointer-events-none relative z-10 h-[240px] sm:h-[280px] md:h-[320px] lg:h-[370px] xl:h-[400px] flex items-end justify-center md:justify-end"
            >
              <div
                className="absolute inset-6 rounded-full blur-3xl opacity-20 -z-10 transition-colors duration-500"
                style={{ backgroundColor: practice.accent }}
              />
              <img
                src={withBasePath(heroPortraitUrl)}
                alt={practice.heroImage?.alt || settings.ownerName}
                className="h-full w-auto max-w-full object-contain object-bottom select-none contrast-[1.03]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 80%, transparent 100%)",
                }}
              />
            </motion.div>
          )}
        </div>

        {/* Dashboard Metrics Cards */}
        <motion.div
          id="proof"
          key={`metrics-${practice.key}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="relative z-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-2 md:mt-0 pt-10 sm:pt-12 border-t border-rule scroll-mt-24 bg-paper/65 backdrop-blur-sm"
        >
          {practice.metrics?.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-6 rounded-2xl border border-rule bg-paper/40 backdrop-blur-sm flex flex-col justify-between min-w-0"
            >
              <div className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-ink-faint mb-2 sm:mb-3">
                {metric.label}
              </div>
              <div
                className={
                  (metric.value?.length ?? 0) > 8
                    ? "font-display text-xl sm:text-2xl xl:text-3xl font-extrabold tracking-tight text-ink break-words"
                    : (metric.value?.length ?? 0) > 4
                      ? "font-display text-xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-ink whitespace-nowrap"
                      : "font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-ink"
                }
              >
                {metric.prefix}
                <span style={{ color: idx === 0 ? practice.accent : undefined }}>
                  {metric.value}
                </span>
                {metric.suffix && (
                  <span className="text-lg sm:text-2xl lg:text-3xl text-ink-muted font-bold ml-0.5">
                    {metric.suffix}
                  </span>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Client Logos Ticker */}
      <div className="mt-16">
        <ClientMarquee
          label={practice.clientsLabel}
          clients={practice.clients}
          accentColor={practice.accent}
        />
      </div>
    </section>
  );
}
