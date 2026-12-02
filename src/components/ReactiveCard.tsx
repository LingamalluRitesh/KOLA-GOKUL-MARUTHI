"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";

interface ReactiveCardProps {
  children: React.ReactNode;
  accent?: string;
  className?: string;
  hoverY?: number;
  onClick?: () => void;
}

/**
 * Cursor-tracking spotlight card with spring lift on hover.
 * Uses CSS variables --mx/--my so pointer movement triggers zero React re-renders.
 */
export function ReactiveCard({
  children,
  accent = "#013CD8",
  className = "",
  hoverY = -4,
  onClick,
}: ReactiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      whileHover={{ y: hoverY }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Pointer-following soft spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${accent}1F, transparent 70%)`,
        }}
      />
      {children}
    </motion.div>
  );
}
