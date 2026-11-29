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
  const [isGateOpen, setIsGateOpen] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Fetch updated data from API if available
  useEffect(() => {
    setIsMounted(true);
    const savedPractice = localStorage.getItem("selected_practice");
    const hasSeenGate = localStorage.getItem("has_seen_gate");

    if (savedPractice) {
      setActivePracticeKey(savedPractice);
    }

    fetch("/api/content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((remoteData: PortfolioData | null) => {
        if (remoteData) {
          setData(remoteData);
          if (!hasSeenGate && remoteData.settings?.gateEnabled) {
            setIsGateOpen(true);
          }
        } else if (!hasSeenGate && (defaultData.settings as any)?.gateEnabled) {
          setIsGateOpen(true);
        }
      })
      .catch((err) => {
        console.log("Using cached initial content:", err);
        if (!hasSeenGate && (defaultData.settings as any)?.gateEnabled) {
          setIsGateOpen(true);
        }
      });
  }, []);

  // Find active practice config
  const activePractice =
    data.practices.find((p) => p.key === activePracticeKey) || data.practices[0];

  // Update CSS Variables on root whenever activePractice changes (color morphing!)
  useEffect(() => {
    if (!activePractice) return;
    const hexToRgb = (hex: string) => {
      const cleaned = hex.replace("#", "").trim();
      const full = cleaned.length === 3
        ? cleaned.split("").map((c) => c + c).join("")
        : cleaned;
      const num = parseInt(full, 16);
      if (isNaN(num)) return "1 60 216";
      return `${(num >> 16) & 255} ${(num >> 8) & 255} ${num & 255}`;
    };

    const root = document.documentElement;
    root.style.setProperty("--color-accent", activePractice.accent);
    root.style.setProperty("--color-accent-rgb", hexToRgb(activePractice.accent));
    root.style.setProperty("--color-accent-deep", activePractice.accentDeep);
    root.style.setProperty("--color-accent-deep-rgb", hexToRgb(activePractice.accentDeep));
    root.style.setProperty("--color-accent-lift", activePractice.accentLift);
    root.style.setProperty("--color-accent-lift-rgb", hexToRgb(activePractice.accentLift));
  }, [activePractice]);

  const handleSelectPractice = (practiceKey: string) => {
    setActivePracticeKey(practiceKey);
    localStorage.setItem("selected_practice", practiceKey);
    localStorage.setItem("has_seen_gate", "true");
    setIsGateOpen(false);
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
        onOpenGate={() => setIsGateOpen(true)}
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
