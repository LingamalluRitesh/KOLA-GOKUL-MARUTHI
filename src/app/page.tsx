"use client";

import React, { useState, useEffect } from "react";
import { PortfolioData, PracticeConfig } from "@/types/portfolio";
import defaultData from "@/data/portfolio-content.json";
import { GateModal } from "@/components/GateModal";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { ProofSection } from "@/components/ProofSection";
import { CrossSellSection } from "@/components/CrossSellSection";
import { ContactSection } from "@/components/ContactSection";

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(defaultData as unknown as PortfolioData);
  const [activePracticeKey, setActivePracticeKey] = useState<string>("mg");
  const [hoveredPracticeKey, setHoveredPracticeKey] = useState<string | null>(null);
  const [isGateOpen, setIsGateOpen] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Fetch updated data and sync Gate state with URL (?practice=mg|ai|ve)
  useEffect(() => {
    setIsMounted(true);

    const syncFromUrl = (gateEnabled: boolean, validKeys: string[]) => {
      const params = new URLSearchParams(window.location.search);
      const urlPractice = params.get("practice");
      if (urlPractice && validKeys.includes(urlPractice)) {
        setActivePracticeKey(urlPractice);
        setIsGateOpen(false);
      } else if (gateEnabled) {
        setIsGateOpen(true);
      } else {
        setIsGateOpen(false);
      }
    };

    const defaultKeys = (defaultData.practices || []).map((p: any) => p.key);
    syncFromUrl(Boolean((defaultData.settings as any)?.gateEnabled), defaultKeys);

    fetch("/api/content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((remoteData: PortfolioData | null) => {
        if (remoteData) {
          setData(remoteData);
          const keys = remoteData.practices.map((p) => p.key);
          syncFromUrl(Boolean(remoteData.settings?.gateEnabled), keys);
        }
      })
      .catch((err) => {
        console.log("Using cached initial content:", err);
      });

    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const urlPractice = params.get("practice");
      if (urlPractice) {
        setActivePracticeKey(urlPractice);
        setIsGateOpen(false);
      } else {
        setIsGateOpen(true);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Find active practice config and preview practice when hovering Navbar options
  const activePractice =
    data.practices.find((p) => p.key === activePracticeKey) || data.practices[0];
  const hoveredPractice =
    hoveredPracticeKey ? data.practices.find((p) => p.key === hoveredPracticeKey) || null : null;
  const visualPractice = hoveredPractice || activePractice;

  // Update CSS Variables on root whenever activePractice or hoveredPractice changes (color morphing!)
  useEffect(() => {
    if (!visualPractice) return;
    const hexToRgb = (hex: string) => {
      const cleaned = hex.replace("#", "").trim();
      const full = cleaned.length === 3
        ? cleaned.split("").map((c) => c + c).join("")
        : cleaned;
      const num = parseInt(full, 16);
      if (isNaN(num)) return "1 60 216";
      return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`;
    };

    const paperHex = hoveredPractice?.hoverBg || "#E1DDD3";
    const root = document.documentElement;
    root.style.setProperty("--color-paper", paperHex);
    root.style.setProperty("--color-paper-rgb", hexToRgb(paperHex));
    root.style.setProperty("--color-accent", visualPractice.accent);
    root.style.setProperty("--color-accent-rgb", hexToRgb(visualPractice.accent));
    root.style.setProperty("--color-accent-deep", visualPractice.accentDeep);
    root.style.setProperty("--color-accent-deep-rgb", hexToRgb(visualPractice.accentDeep));
    root.style.setProperty("--color-accent-lift", visualPractice.accentLift);
    root.style.setProperty("--color-accent-lift-rgb", hexToRgb(visualPractice.accentLift));
  }, [visualPractice, hoveredPractice]);

  const handleSelectPractice = (practiceKey: string) => {
    setActivePracticeKey(practiceKey);
    setHoveredPracticeKey(null);
    setIsGateOpen(false);
    window.history.pushState({}, "", `/?practice=${encodeURIComponent(practiceKey)}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenGate = () => {
    setHoveredPracticeKey(null);
    setIsGateOpen(true);
    if (window.location.search) {
      window.history.pushState({}, "", "/");
    }
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <div className="font-mono text-xs text-ink-muted animate-pulse">
          Loading Portfolio...
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-paper text-ink selection:bg-accent selection:text-paper relative">
      {/* Fullscreen Gate Modal (Entrance Mode Selector) */}
      <GateModal
        isOpen={isGateOpen}
        onSelectPractice={handleSelectPractice}
        practices={data.practices}
        settings={data.settings}
      />

      {/* Main Navbar */}
      <Navbar
        practices={data.practices}
        activePractice={activePractice}
        onSelectPractice={handleSelectPractice}
        onHoverPractice={setHoveredPracticeKey}
        onOpenGate={handleOpenGate}
        settings={data.settings}
      />

      {/* Hero Section */}
      <HeroSection practice={activePractice} settings={data.settings} />

      {/* Work / Productions Showcase */}
      <WorkSection practice={activePractice} projects={data.projects} />

      {/* Proof / Working Pipeline & Guarantees */}
      <ProofSection
        practice={activePractice}
        testimonials={data.testimonials}
      />

      {/* Cross-Sell Practice Switcher */}
      <CrossSellSection
        currentPractice={activePractice}
        allPractices={data.practices}
        onSwitchPractice={handleSelectPractice}
      />

      {/* Contact & Booking Section */}
      <ContactSection practice={activePractice} settings={data.settings} />
    </main>
  );
}
