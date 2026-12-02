"use client";

import React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Calendar, Sparkles } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";
import { ClientMarquee } from "./ClientMarquee";
import { PortraitStage3D } from "./PortraitStage3D";
import { ReactiveCard } from "./ReactiveCard";

interface HeroSectionProps {
  practice: PracticeConfig;
  settings: SiteSettings;
}

export function HeroSection({ practice, settings }: HeroSectionProps) {
  const heroPortraitUrl = practice.heroImage?.url || "/images/hero-portrait.png";

  // Normalized pointer coords across entire Hero container (-1 to 1)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothBgX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothBgY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const bgPctX = useTransform(smoothBgX, [-1, 1], [15, 85]);
  const bgPctY = useTransform(smoothBgY, [-1, 1], [15, 85]);
  const heroAtmosphere = useMotionTemplate`radial-gradient(620px circle at ${bgPctX}% ${bgPctY}%, ${practice.accent}18, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-8 sm:pt-14 pb-16 overflow-hidden"
    >
      {/* Pointer-following subtle atmosphere wash across hero canvas */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: heroAtmosphere }}
      />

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
        <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-8 lg:gap-10 pb-6 sm:pb-8">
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
              <motion.a
                href={settings.calendarUrl || "#contact"}
                target={settings.calendarUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-tight text-paper transition-shadow duration-300 shadow-md hover:shadow-xl"
                style={{ backgroundColor: practice.accent }}
              >
                <Calendar className="w-4 h-4" />
                <span>{practice.ctaPrimary || "Book a 15 min call"}</span>
              </motion.a>

              <motion.a
                href="#work"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-tight border border-rule hover:border-ink bg-paper/75 backdrop-blur-sm hover:bg-ink hover:text-paper transition-colors duration-300"
              >
                <span>{practice.ctaSecondary || "See the work"}</span>
                <ArrowDown className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>

          {/* Interactive 3D Pointer-Reactive Portrait Stage (Responsive across Mobile, Tablet & PC) */}
          {heroPortraitUrl && (
            <motion.div
              key={`portrait-${practice.key}`}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="md:col-span-5 lg:col-span-4 relative z-10 flex items-end justify-center md:justify-end pt-2 md:pt-0"
            >
              <PortraitStage3D
                src={heroPortraitUrl}
                alt={practice.heroImage?.alt || settings.ownerName}
                accent={practice.accent}
                accentDeep={practice.accentDeep}
                accentLift={practice.accentLift}
                pointerX={pointerX}
                pointerY={pointerY}
                variant="hero"
                badgeLabel={practice.name}
                badgeSub={settings.location?.split("·")[0]?.trim() || "Remote"}
                className="w-[260px] sm:w-[300px] md:w-full max-w-[300px] lg:max-w-[360px] xl:max-w-[400px] h-[270px] sm:h-[305px] md:h-[320px] lg:h-[365px] xl:h-[410px]"
              />
            </motion.div>
          )}
        </div>

        {/* Dashboard Metrics Cards (Cursor Spotlight + Spring Lift) */}
        <motion.div
          id="proof"
          key={`metrics-${practice.key}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="relative z-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-4 md:mt-0 pt-10 sm:pt-12 border-t border-rule scroll-mt-24 bg-paper/65 backdrop-blur-sm"
        >
          {practice.metrics?.map((metric, idx) => (
            <ReactiveCard
              key={idx}
              accent={practice.accent}
              hoverY={-4}
              className="p-4 sm:p-6 rounded-2xl border border-rule hover:border-ink/35 bg-paper/55 backdrop-blur-sm flex flex-col justify-between min-w-0 hover:shadow-lg transition-colors"
            >
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2 sm:mb-3">
                <div className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-ink-faint">
                  {metric.label}
                </div>
                <span
                  className="w-1.5 h-1.5 rounded-full opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all shrink-0"
                  style={{ backgroundColor: practice.accent }}
                />
              </div>
              <div
                className={`relative z-10 ${
                  (metric.value?.length ?? 0) > 8
                    ? "font-display text-xl sm:text-2xl xl:text-3xl font-extrabold tracking-tight text-ink break-words"
                    : (metric.value?.length ?? 0) > 4
                      ? "font-display text-xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight text-ink whitespace-nowrap"
                      : "font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-ink"
                }`}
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
            </ReactiveCard>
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
