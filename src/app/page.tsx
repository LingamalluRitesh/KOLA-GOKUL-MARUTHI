"use client";

import React, { useState, useEffect } from "react";
import { PortfolioData, PracticeConfig } from "@/types/portfolio";
import defaultData from "@/data/portfolio-content.json";
import { normalizePortfolioData } from "@/lib/normalize-data";
import { GateModal } from "@/components/GateModal";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { ToolsSkillsSection } from "@/components/ToolsSkillsSection";
import { ProofSection } from "@/components/ProofSection";
import { CrossSellSection } from "@/components/CrossSellSection";
import { ContactSection } from "@/components/ContactSection";

export default function PortfolioPage() {
  const [data, setData] = useState<PortfolioData>(defaultData as unknown as PortfolioData);
  const [activePracticeKey, setActivePracticeKey] = useState<string>("mg");
  const [hoveredPracticeKey, setHoveredPracticeKey] = useState<string | null>(null);
  const [isGateOpen, setIsGateOpen] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Sync Gate & optional local preview (?preview=1) with URL (?practice=mg|ai|ve)
  useEffect(() => {
    setIsMounted(true);

    let activeData = defaultData as unknown as PortfolioData;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "1") {
      try {
        const draft = localStorage.getItem("portfolio_draft_data");
        if (draft) {
          activeData = normalizePortfolioData(JSON.parse(draft) as PortfolioData);
          setData(activeData);
        }
      } catch {
        // fallback to compiled JSON
      }
    }

    const syncFromUrl = (gateEnabled: boolean, validKeys: string[]) => {
      const currentParams = new URLSearchParams(window.location.search);
      const urlPractice = currentParams.get("practice");
      if (urlPractice && validKeys.includes(urlPractice)) {
        setActivePracticeKey(urlPractice);
        setIsGateOpen(false);
      } else if (gateEnabled) {
        setIsGateOpen(true);
      } else {
        setIsGateOpen(false);
      }
    };

    const keys = activeData.practices.map((p) => p.key);
    syncFromUrl(Boolean(activeData.settings?.gateEnabled), keys);

    const handlePopState = () => {
      const p = new URLSearchParams(window.location.search);
      const urlPractice = p.get("practice");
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
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const params = new URLSearchParams(window.location.search);
    const previewSuffix = params.get("preview") === "1" ? "&preview=1" : "";
    setActivePracticeKey(practiceKey);
    setHoveredPracticeKey(null);
    setIsGateOpen(false);
    window.history.pushState({}, "", `${base}/?practice=${encodeURIComponent(practiceKey)}${previewSuffix}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenGate = () => {
    const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const params = new URLSearchParams(window.location.search);
    const previewSuffix = params.get("preview") === "1" ? "?preview=1" : "";
    setHoveredPracticeKey(null);
    setIsGateOpen(true);
    if (window.location.search) {
      window.history.pushState({}, "", `${base}/${previewSuffix}`);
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
    <main className="min-h-screen w-full overflow-x-hidden bg-paper text-ink selection:bg-accent selection:text-paper relative">
      {isGateOpen ? (
        <GateModal
          isOpen={isGateOpen}
          onSelectPractice={handleSelectPractice}
          practices={data.practices}
          settings={data.settings}
        />
      ) : (
        <>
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

          {/* Tools & Skills Showcase */}
          <ToolsSkillsSection practice={activePractice} />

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
        </>
      )}
    </main>
  );
}
