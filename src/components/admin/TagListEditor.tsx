"use client";

import React, { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { ToolLogo } from "../ToolLogo";

interface TagListEditorProps {
  label: string;
  helperText?: string;
  items: string[];
  onChange: (items: string[]) => void;
  syncKey: string | number;
  placeholder?: string;
  addPlaceholder?: string;
  badgeColorClass?: string;
  showToolIcons?: boolean;
  accentColor?: string;
}

/**
 * Unconstrained comma-separated + clickable chip tag editor.
 * Keeps raw text decoupled per keystroke so commas and spaces never vanish while typing.
 */
export function TagListEditor({
  label,
  helperText,
  items,
  onChange,
  syncKey,
  placeholder = "Type items separated by commas...",
  addPlaceholder = "Add single item...",
  badgeColorClass = "bg-white/10 text-white border-white/15",
  showToolIcons = false,
  accentColor = "#013CD8",
}: TagListEditorProps) {
  const [rawText, setRawText] = useState<string>(() => items.join(", "));
  const [singleItem, setSingleItem] = useState<string>("");

  useEffect(() => {
    setRawText(items.join(", "));
    // Sync raw text only on practice switch or draft reset, never mid-typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [syncKey]);

  const parseCommaList = (text: string) =>
    text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const handleRawChange = (val: string) => {
    setRawText(val);
    onChange(parseCommaList(val));
  };

  const handleAddSingle = () => {
    const cleaned = singleItem.trim();
    if (!cleaned) return;
    const additions = parseCommaList(cleaned);
    if (additions.length === 0) return;
    const next = [...items, ...additions];
    setRawText(next.join(", "));
    onChange(next);
    setSingleItem("");
  };

  const handleRemoveIndex = (idxToRemove: number) => {
    const next = items.filter((_, i) => i !== idxToRemove);
    setRawText(next.join(", "));
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label className="block font-mono text-xs text-white/75 font-medium">{label}</label>
        {helperText && (
          <span className="font-mono text-[10px] text-white/45">{helperText}</span>
        )}
      </div>

      {/* Free-typing comma-separated input */}
      <input
        type="text"
        value={rawText}
        onChange={(e) => handleRawChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 focus:border-blue-500/60 focus:outline-none font-mono text-xs text-white"
      />

      {/* Quick single-item adder + live removable chips */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={singleItem}
            onChange={(e) => setSingleItem(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddSingle();
              }
            }}
            placeholder={addPlaceholder}
            className="w-44 sm:w-52 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 focus:border-blue-500/60 focus:outline-none font-mono text-[11px] text-white"
          />
          <button
            type="button"
            onClick={handleAddSingle}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-[11px] text-white transition-colors"
          >
            <Plus className="w-3 h-3" />
            <span>Add</span>
          </button>
        </div>

        {items.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={`group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] ${badgeColorClass}`}
          >
            {showToolIcons && (
              <ToolLogo name={item} accent={accentColor} size="xs" />
            )}
            <span>{item}</span>
            <button
              type="button"
              onClick={() => handleRemoveIndex(idx)}
              aria-label={`Remove ${item}`}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
