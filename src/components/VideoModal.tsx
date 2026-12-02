"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Clock, Sparkles, ExternalLink, Code2 } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { withBasePath } from "@/lib/utils";

interface VideoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  accentColor: string;
}

export function VideoModal({ project, onClose, accentColor }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  // Helper to extract YouTube video ID or embed URL
  const getEmbedUrl = (url?: string | null, source?: string) => {
    if (!url) return null;
    if (source === "youtube" || url.includes("youtube.com") || url.includes("youtu.be")) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      const id = match && match[2].length === 11 ? match[2] : null;
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1` : url;
    }
    if (source === "vimeo" || url.includes("vimeo.com")) {
      const match = url.match(/vimeo\.com\/(\d+)/);
      const id = match ? match[1] : null;
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : url;
    }
    return url;
  };

  const hasVideo = Boolean(
    project.embedCode || (project.videoUrl && project.videoSource !== "none")
  );
  const embedUrl = hasVideo ? getEmbedUrl(project.videoUrl, project.videoSource) : null;
  const posterSrc = withBasePath(project.resolvedPoster || "");

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-ink/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className={`relative z-10 w-full max-h-[92vh] flex flex-col bg-paper rounded-2xl border border-rule overflow-y-auto shadow-2xl ${
            project.format === "short" ? "max-w-sm sm:max-w-md" : "max-w-4xl"
          }`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-rule bg-paper shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: accentColor }}
              />
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted truncate">
                {project.clientName} · {project.category}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-ink-muted hover:text-ink hover:bg-ink/5 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Media / Project Preview Container */}
          <div
            className={`relative bg-black w-full shrink-0 overflow-hidden mx-auto ${
              project.format === "short" ? "aspect-[9/16] max-h-[62vh]" : "aspect-[16/9] max-h-[68vh]"
            }`}
          >
            {project.embedCode ? (
              <div
                className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full"
                dangerouslySetInnerHTML={{ __html: project.embedCode }}
              />
            ) : hasVideo && project.videoSource === "direct" && project.videoUrl ? (
              <video
                src={project.videoUrl}
                poster={posterSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            ) : embedUrl ? (
              <iframe
                src={embedUrl}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : posterSrc ? (
              <img
                src={posterSrc}
                alt={project.title}
                className="w-full h-full object-contain bg-[#13121A]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-paper/60 p-8 text-center">
                <Play className="w-12 h-12 mb-3 opacity-40" />
                <p className="font-mono text-xs">No preview media provided.</p>
              </div>
            )}
          </div>

          {/* Metadata Footer */}
          <div className="p-6 bg-paper border-t border-rule space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-2xl font-bold text-ink">
                  {project.title}
                </h3>
                {project.description && (
                  <p className="font-body text-sm text-ink-muted mt-1 leading-relaxed">
                    {project.description}
                  </p>
                )}
              </div>

              {project.results && (
                <div
                  className="px-3 py-1.5 rounded-full text-xs font-mono font-bold tracking-tight text-paper shrink-0 flex items-center gap-1.5"
                  style={{ backgroundColor: accentColor }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{project.results}</span>
                </div>
              )}
            </div>

            {project.techStack && project.techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="px-2.5 py-1 rounded-lg bg-ink/5 border border-rule-soft font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {(project.liveUrl || project.repoUrl) && (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs font-semibold text-paper transition-transform hover:scale-105"
                    style={{ backgroundColor: accentColor }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Project</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rule hover:border-ink font-mono text-xs font-semibold text-ink transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Source / Repo</span>
                  </a>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-ink-faint pt-2 border-t border-rule-soft">
              {project.duration && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {project.duration}
                </span>
              )}
              <span>
                {hasVideo
                  ? `Format: ${project.format === "short" ? "9:16 Vertical" : "16:9 Landscape"}`
                  : `Category: ${project.category}`}
              </span>
              <span>Year: {project.year}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
