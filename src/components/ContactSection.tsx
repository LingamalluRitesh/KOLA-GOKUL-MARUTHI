"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Mail, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PracticeConfig, SiteSettings } from "@/types/portfolio";

interface ContactSectionProps {
  practice: PracticeConfig;
  settings: SiteSettings;
}

export function ContactSection({ practice, settings }: ContactSectionProps) {
  return (
    <footer id="contact" className="pt-20 sm:pt-28 pb-12 border-t border-rule bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rule bg-ink/5 font-mono text-xs text-ink-muted mb-8">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: practice.accent }}
            />
            <span>{practice.ctaEyebrow || "Open for new productions · Limited availability"}</span>
          </div>

          {/* Headline */}
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] text-ink mb-8 break-words">
            {practice.ctaHeadline?.map((segment, idx) => (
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
          </h2>

          <p className="font-body text-lg sm:text-2xl text-ink-muted max-w-2xl font-normal leading-relaxed mb-10">
            {practice.ctaBody || "I'll tell you on a 15 min call what I'd change and what I'd expect it to move, before you pay me anything."}
          </p>

          {/* Bullet points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {practice.ctaPoints?.map((point, idx) => (
              <div key={idx} className="flex items-start gap-2.5 font-mono text-xs text-ink-muted min-w-0">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: practice.accent }} />
                <span className="break-all sm:break-words">{point}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.a
              href={settings.calendarUrl || `mailto:${settings.email}`}
              target={settings.calendarUrl?.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-mono text-sm font-semibold tracking-tight text-paper shadow-xl hover:shadow-2xl transition-shadow"
              style={{ backgroundColor: practice.accent }}
            >
              <Calendar className="w-4 h-4" />
              <span>{practice.ctaPrimary || "Book a 15 min call"}</span>
            </motion.a>

            <motion.a
              href={`mailto:${settings.email}?subject=Project%20Enquiry%20via%20Portfolio`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-mono text-sm font-semibold tracking-tight border border-rule hover:border-ink bg-paper hover:bg-ink hover:text-paper transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email me instead</span>
            </motion.a>
          </div>
        </div>

        {/* Bottom Socials & Copyright */}
        <div className="mt-24 pt-8 border-t border-rule flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs text-ink-faint">
          <div>
            <div className="text-ink font-semibold">{practice.footerTagline}</div>
            <div className="mt-1">© {new Date().getFullYear()} {settings.ownerName}. All rights reserved.</div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {settings.socials?.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors flex items-center gap-1 group"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
