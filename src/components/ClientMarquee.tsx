"use client";

import React from "react";

interface ClientMarqueeProps {
  label: string;
  clients: string[];
  accentColor: string;
}

export function ClientMarquee({ label, clients, accentColor }: ClientMarqueeProps) {
  if (!clients || clients.length === 0) return null;

  // Duplicate list to achieve seamless infinite looping
  const repeatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <div className="relative w-full py-8 border-y border-rule overflow-hidden bg-ink/[0.015]">
      {/* Left and right fade gradients matching sudhanshu.me */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-paper to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-paper to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            {label || "Trusted by teams and creators"}
          </span>
        </div>
      </div>

      <div className="flex select-none overflow-hidden">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap pl-4">
          {repeatedClients.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 font-display text-xl sm:text-2xl font-bold tracking-tight text-ink/75 hover:text-ink transition-colors cursor-default"
            >
              <span>{client}</span>
              <span className="text-rule text-base font-normal">/</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
