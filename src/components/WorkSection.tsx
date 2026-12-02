"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles, Filter, Code2, ExternalLink } from "lucide-react";
import { ProjectItem, PracticeConfig } from "@/types/portfolio";
import { VideoModal } from "./VideoModal";
import { withBasePath } from "@/lib/utils";

interface WorkSectionProps {
  practice: PracticeConfig;
  projects: ProjectItem[];
}

export function WorkSection({ practice, projects }: WorkSectionProps) {
  const [selectedFormat, setSelectedFormat] = useState<"all" | "short" | "long">("all");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    setSelectedFormat("all");
    setActiveCategory("all");
  }, [practice.key]);

  // Filter projects by current active practice
  const practiceProjects = projects.filter((p) => {
    const keys = (p.practiceKey || "").split(",").map((k) => k.trim());
    return keys.includes(practice.key) || keys.includes("both");
  });

  // Extract unique categories for this practice
  const categories = [
    "all",
    ...Array.from(new Set(practiceProjects.map((p) => p.category).filter(Boolean))),
  ];
  const hasMultipleFormats =
    new Set(practiceProjects.map((p) => p.format)).size > 1;

  // Apply filters
  const filteredProjects = practiceProjects.filter((p) => {
    const matchesFormat =
      !hasMultipleFormats || selectedFormat === "all" || p.format === selectedFormat;
    const matchesCategory = activeCategory === "all" || p.category === activeCategory;
    return matchesFormat && matchesCategory;
  });

  return (
    <section id="work" className="py-20 sm:py-28 border-t border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: practice.accent }}
              />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                Portfolio Showcase · {practice.name}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink break-words">
              {practice.workHeading || "Work, filed by the number it had to move."}
            </h2>
          </div>

          <div className="font-mono text-xs text-ink-faint shrink-0">
            Showing {filteredProjects.length} of {practiceProjects.length} productions
          </div>
        </div>

        {/* Filter Controls Bar */}
        {(hasMultipleFormats || categories.length > 2) && (
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-2xl bg-paper/60 border border-rule mb-10 sm:mb-12">
            {/* Format Selector */}
            {hasMultipleFormats && (
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-ink/5">
                {[
                  { id: "all", label: "All Formats" },
                  { id: "short", label: "Short form (9:16)" },
                  { id: "long", label: "Long form (16:9)" },
                ].map((tab) => {
                  const isSelected = selectedFormat === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedFormat(tab.id as any)}
                      className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all ${
                        isSelected
                          ? "bg-paper text-ink shadow-sm border border-rule-soft font-semibold"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Category Filter Pills */}
            {categories.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-ink-faint mr-1" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                      activeCategory === cat
                        ? "text-paper font-semibold"
                        : "text-ink-muted hover:text-ink hover:bg-ink/5 border border-rule-soft"
                    }`}
                    style={activeCategory === cat ? { backgroundColor: practice.accent } : undefined}
                  >
                    {cat === "all" ? "All Categories" : cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-rule rounded-3xl p-8">
            <p className="font-mono text-sm text-ink-muted">
              No productions found under this filter. Select another format or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, idx) => {
                const isShort = project.format === "short";
                const hasVideo = Boolean(
                  project.embedCode || (project.videoUrl && project.videoSource !== "none")
                );
                const posterSrc = withBasePath(
                  project.resolvedPoster ||
                    "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"
                );
                return (
                  <motion.div
                    key={project.id || idx}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                    onClick={() => setActiveProject(project)}
                    className="group relative cursor-pointer flex flex-col justify-between rounded-2xl border border-rule bg-paper/65 hover:border-ink hover:shadow-2xl transition-colors duration-300 overflow-hidden"
                  >
                    {/* Media Poster Container */}
                    <div
                      className={`relative w-full overflow-hidden bg-black/90 ${
                        isShort ? "aspect-[9/14] sm:aspect-[9/15]" : "aspect-[16/10]"
                      }`}
                    >
                      <img
                        src={posterSrc}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Dark gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-1.5 z-10">
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-medium tracking-tight bg-black/70 backdrop-blur-md text-paper border border-white/10 shrink-0">
                          {hasVideo
                            ? isShort
                              ? "9:16 Vertical"
                              : "16:9 Landscape"
                            : project.category}
                        </span>

                        {project.results && (
                          <span
                            className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-tight text-white flex items-center gap-1 shadow-md max-w-[65%] truncate"
                            style={{ backgroundColor: practice.accent }}
                          >
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span className="truncate">{project.results}</span>
                          </span>
                        )}
                      </div>

                      {/* Play / Inspect Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full flex items-center justify-center text-white backdrop-blur-md bg-black/50 border border-white/20 shadow-xl group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300">
                          {hasVideo ? (
                            <Play className="w-6 h-6 ml-1 fill-current" />
                          ) : project.liveUrl ? (
                            <ExternalLink className="w-5 h-5" />
                          ) : (
                            <Code2 className="w-5 h-5" />
                          )}
                        </div>
                      </div>

                      {/* Bottom duration pill */}
                      {project.duration && (
                        <div className="absolute bottom-3 right-3 z-10 px-2 py-0.5 rounded text-[10px] font-mono bg-black/70 text-white/90">
                          {project.duration}
                        </div>
                      )}
                    </div>

                    {/* Card Body & Info */}
                    <div className="p-5 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between font-mono text-xs text-ink-faint mb-1.5">
                          <span>{project.clientName}</span>
                          <span>{project.year}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                          {project.title}
                        </h3>

                        {project.description && (
                          <p className="font-body text-sm text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        )}

                        {project.techStack && project.techStack.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {project.techStack.slice(0, 4).map((tech, tIdx) => (
                              <span
                                key={`${tech}-${tIdx}`}
                                className="px-2 py-0.5 rounded-md bg-ink/5 border border-rule-soft font-mono text-[10px] text-ink-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-rule-soft flex items-center justify-between font-mono text-xs text-ink-faint">
                        <span>{project.category}</span>
                        <span className="font-semibold text-ink group-hover:text-accent group-hover:translate-x-0.5 transition-all">
                          {hasVideo ? "Watch video →" : "Inspect build →"}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Video Modal Lightbox */}
      <VideoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        accentColor={practice.accent}
      />
    </section>
  );
}
