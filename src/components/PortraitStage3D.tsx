"use client";

import React from "react";
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
} from "framer-motion";
import { withBasePath } from "@/lib/utils";

interface PortraitStage3DProps {
  src: string;
  alt: string;
  accent: string;
  accentDeep?: string;
  accentLift?: string;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  variant?: "hero" | "gate";
  badgeLabel?: string;
  badgeSub?: string;
  objectPosition?: string;
  className?: string;
}

export function PortraitStage3D({
  src,
  alt,
  accent,
  accentDeep,
  accentLift,
  pointerX,
  pointerY,
  variant = "hero",
  badgeLabel,
  badgeSub,
  objectPosition,
  className = "",
}: PortraitStage3DProps) {
  const springConfig = { stiffness: 150, damping: 20, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const isHero = variant === "hero";
  const maxTiltY = isHero ? 14 : 9;
  const maxTiltX = isHero ? 10 : 6;

  // Tilt stage toward pointer side cleanly
  const rotateY = useTransform(smoothX, [-1, 1], [-maxTiltY, maxTiltY]);
  const rotateX = useTransform(smoothY, [-1, 1], [maxTiltX, -maxTiltX]);

  // Opposite back-layer vs foreground parallax depth shifts
  const backX = useTransform(smoothX, [-1, 1], [12, -12]);
  const backY = useTransform(smoothY, [-1, 1], [10, -10]);
  const subjectX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const subjectY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const fgX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const fgY = useTransform(smoothY, [-1, 1], [-12, 12]);

  // Dynamic light source tracking pointer side (0% to 100%)
  const glowPctX = useTransform(smoothX, [-1, 1], [15, 85]);
  const glowPctY = useTransform(smoothY, [-1, 1], [15, 85]);
  const sideGlow = useMotionTemplate`radial-gradient(280px circle at ${glowPctX}% ${glowPctY}%, ${accentLift || accent}42, ${accent}18 45%, transparent 75%)`;
  const rimGlow = useMotionTemplate`radial-gradient(220px circle at ${glowPctX}% ${glowPctY}%, rgba(255,255,255,0.28), transparent 65%)`;

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ perspective: 1150 }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full flex items-end justify-center"
      >
        {/* Depth Layer 1 (Back): Ambient glowing volumetric aura shifting with pointer */}
        <motion.div
          aria-hidden="true"
          style={{
            x: backX,
            y: backY,
            transform: "translateZ(-32px)",
          }}
          className="pointer-events-none absolute inset-x-4 bottom-2 top-8 rounded-full blur-3xl opacity-55 transition-colors duration-500"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${accentLift || accent}55, ${accent}22 55%, transparent 78%)`,
            }}
          />
        </motion.div>

        {/* Depth Layer 2 (Pedestal Card): Editorial frosted frame behind torso so head pops out above */}
        {isHero && (
          <motion.div
            aria-hidden="true"
            style={{
              x: backX,
              y: backY,
              transform: "translateZ(-16px)",
            }}
            className="pointer-events-none absolute inset-x-2 sm:inset-x-3 bottom-0 h-[76%] rounded-[28px] border border-rule-mid/70 bg-paper/45 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(20,19,17,0.22)] overflow-hidden"
          >
            {/* Dynamic cursor-side directional glow */}
            <motion.div
              className="absolute inset-0 transition-opacity duration-300"
              style={{ background: sideGlow }}
            />

            {/* Subtle architectural corner reticle accents */}
            <div
              className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l opacity-45 transition-colors duration-500"
              style={{ borderColor: accentDeep || accent }}
            />
            <div
              className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r opacity-45 transition-colors duration-500"
              style={{ borderColor: accentDeep || accent }}
            />

            {/* Fine subtle orbital ring watermark */}
            <div
              className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full border opacity-20"
              style={{ borderColor: accent }}
            />
          </motion.div>
        )}

        {/* Gate variant subtle reactive directional ring & light wash behind side profile */}
        {!isHero && (
          <motion.div
            aria-hidden="true"
            style={{
              x: backX,
              y: backY,
              transform: "translateZ(-18px)",
              background: sideGlow,
            }}
            className="pointer-events-none absolute inset-x-6 bottom-2 top-8 rounded-full blur-2xl opacity-75"
          />
        )}

        {/* Depth Layer 3 (Middle Foreground): Crisp B&W Portrait Cutout stepping out of pedestal */}
        <motion.div
          style={{
            x: subjectX,
            y: subjectY,
            transform: "translateZ(28px)",
          }}
          className={`relative z-10 h-full w-full flex items-end ${
            isHero ? "justify-center px-3 sm:px-4" : "justify-center md:justify-end"
          }`}
        >
          <img
            src={withBasePath(src)}
            alt={alt}
            className={`h-full w-auto max-w-full object-contain object-bottom contrast-[1.06] ${
              isHero
                ? "drop-shadow-[0_18px_28px_rgba(20,19,17,0.26)]"
                : "drop-shadow-[0_14px_24px_rgba(20,19,17,0.18)]"
            }`}
            style={{
              objectPosition: objectPosition || "50% 15%",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
          />

          {/* Subtle pointer-following specular rim overlay on pedestal surface */}
          {isHero && (
            <motion.div
              aria-hidden="true"
              style={{ background: rimGlow }}
              className="pointer-events-none absolute inset-x-3 bottom-0 h-[76%] rounded-[28px] mix-blend-soft-light opacity-70"
            />
          )}
        </motion.div>

        {/* Depth Layer 4 (Top Floating Parallax Chips): Cleanly docked along lower edges */}
        {isHero && badgeLabel && (
          <motion.div
            style={{
              x: fgX,
              y: fgY,
              transform: "translateZ(52px)",
            }}
            className="pointer-events-none hidden sm:flex absolute left-4 bottom-4 z-20 items-center gap-2 px-3 py-1.5 rounded-full border border-rule bg-paper/90 backdrop-blur-md shadow-md"
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse shrink-0"
              style={{ backgroundColor: accent }}
            />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
              {badgeLabel}
            </span>
          </motion.div>
        )}

        {isHero && badgeSub && (
          <motion.div
            style={{
              x: fgX,
              y: fgY,
              transform: "translateZ(48px)",
            }}
            className="pointer-events-none hidden lg:flex absolute right-4 top-[26%] z-20 items-center gap-1.5 px-2.5 py-1 rounded-full border border-rule bg-paper/85 backdrop-blur-md shadow-sm"
          >
            <span className="font-mono text-[10px] font-medium text-ink-muted">
              {badgeSub}
            </span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
