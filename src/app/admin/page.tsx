"use client";

import React, { useState, useEffect } from "react";
import defaultData from "@/data/portfolio-content.json";
import { withBasePath } from "@/lib/utils";
import { normalizePortfolioData } from "@/lib/normalize-data";
import { TagListEditor } from "@/components/admin/TagListEditor";
import {
  PortfolioData,
  ProjectItem,
} from "@/types/portfolio";
import {
  Lock,
  Unlock,
  Save,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  FolderKanban,
  User,
  ShieldCheck,
  CheckCircle,
  Eye,
  LogOut,
  Palette,
  Download,
  Github,
  RotateCcw,
} from "lucide-react";

const ALLOWED_PIN_HASHES = [
  "ad18d45656560dec7dc1335e748b64fcde70d60fcfe9b7d9235017b747ed1111", // maruthi2026
  "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9", // admin123
];

async function sha256Hex(text: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return "";
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  const [data, setData] = useState<PortfolioData | null>(null);
  const [activeTab, setActiveTab] = useState<"projects" | "practices" | "profile" | "process" | "publish">("projects");
  const [activePracticeIndex, setActivePracticeIndex] = useState<number>(0);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveMessage, setSaveMessage] = useState<string>("");
  const [hasLocalDraft, setHasLocalDraft] = useState<boolean>(false);
  const [draftRevision, setDraftRevision] = useState<number>(0);

  // GitHub static publishing credentials (stored only in browser localStorage)
  const [ghRepo, setGhRepo] = useState<string>("LingamalluRitesh/KOLA-GOKUL-MARUTHI");
  const [ghBranch, setGhBranch] = useState<string>("main");
  const [ghToken, setGhToken] = useState<string>("");

  // Project editing modal state
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState<boolean>(false);

  const loadContent = () => {
    try {
      const draft = localStorage.getItem("portfolio_draft_data");
      if (draft) {
        setData(normalizePortfolioData(JSON.parse(draft) as PortfolioData));
        setHasLocalDraft(true);
        setDraftRevision((r) => r + 1);
        return;
      }
    } catch {
      // ignore corrupted draft
    }
    setData(defaultData as unknown as PortfolioData);
    setHasLocalDraft(false);
    setDraftRevision((r) => r + 1);
  };

  // Check auth session & saved GitHub settings
  useEffect(() => {
    const token = localStorage.getItem("portfolio_admin_auth");
    const savedRepo = localStorage.getItem("portfolio_gh_repo");
    const savedBranch = localStorage.getItem("portfolio_gh_branch");
    const savedGhToken = localStorage.getItem("portfolio_gh_token");
    if (savedRepo) setGhRepo(savedRepo);
    if (savedBranch) setGhBranch(savedBranch);
    if (savedGhToken) setGhToken(savedGhToken);

    if (token) {
      setIsAuthenticated(true);
      loadContent();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const hash = await sha256Hex(pinInput.trim());
    const fallbackMatch = !hash && (pinInput.trim() === "maruthi2026" || pinInput.trim() === "admin123");
    if (ALLOWED_PIN_HASHES.includes(hash) || fallbackMatch) {
      localStorage.setItem("portfolio_admin_auth", hash || "authenticated");
      setIsAuthenticated(true);
      loadContent();
    } else {
      setAuthError("Invalid access PIN. Try 'maruthi2026'");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("portfolio_admin_auth");
    setIsAuthenticated(false);
  };

  const handleSaveDraft = () => {
    if (!data) return;
    localStorage.setItem("portfolio_draft_data", JSON.stringify(data));
    setHasLocalDraft(true);
    setSaveMessage("Saved local preview! Click View Preview to test.");
    setTimeout(() => setSaveMessage(""), 4000);
  };

  const handleResetDraft = () => {
    localStorage.removeItem("portfolio_draft_data");
    setData(defaultData as unknown as PortfolioData);
    setHasLocalDraft(false);
    setDraftRevision((r) => r + 1);
    setSaveMessage("Draft cleared. Restored published portfolio data.");
    setTimeout(() => setSaveMessage(""), 4000);
  };

  const handleDownloadJson = () => {
    if (!data) return;
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePublishGithub = async () => {
    if (!data) return;
    if (!ghToken.trim()) {
      setActiveTab("publish");
      setSaveMessage("Enter your GitHub Token in Publish & GitHub tab first.");
      setTimeout(() => setSaveMessage(""), 4500);
      return;
    }

    setIsSaving(true);
    setSaveMessage("");
    try {
      localStorage.setItem("portfolio_gh_repo", ghRepo.trim());
      localStorage.setItem("portfolio_gh_branch", ghBranch.trim());
      localStorage.setItem("portfolio_gh_token", ghToken.trim());
      localStorage.setItem("portfolio_draft_data", JSON.stringify(data));
      setHasLocalDraft(true);

      const filePath = "src/data/portfolio-content.json";
      const apiBase = `https://api.github.com/repos/${ghRepo.trim()}/contents/${filePath}`;

      // 1. Get existing file SHA
      const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(ghBranch.trim())}`, {
        headers: {
          Authorization: `Bearer ${ghToken.trim()}`,
          Accept: "application/vnd.github+json",
        },
      });
      if (!getRes.ok) {
        const errJson = await getRes.json().catch(() => ({}));
        throw new Error(errJson.message || `GitHub fetch failed (${getRes.status})`);
      }
      const fileMeta = await getRes.json();

      // 2. Encode UTF-8 JSON to Base64 and commit update (with normalized paths & defaults)
      const cleanPayload = normalizePortfolioData(data);
      const jsonText = JSON.stringify(cleanPayload, null, 2) + "\n";
      const bytes = new TextEncoder().encode(jsonText);
      let binary = "";
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const contentBase64 = btoa(binary);

      const putRes = await fetch(apiBase, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${ghToken.trim()}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "chore(admin): update portfolio content",
          content: contentBase64,
          sha: fileMeta.sha,
          branch: ghBranch.trim(),
        }),
      });

      if (!putRes.ok) {
        const errJson = await putRes.json().catch(() => ({}));
        throw new Error(errJson.message || `GitHub publish failed (${putRes.status})`);
      }

      localStorage.removeItem("portfolio_draft_data");
      setHasLocalDraft(false);
      setSaveMessage("Published to GitHub! Site will auto-deploy in ~45s.");
      setTimeout(() => setSaveMessage(""), 6000);
    } catch (err: any) {
      setSaveMessage("Publish error: " + (err?.message || "Unknown error"));
    } finally {
      setIsSaving(false);
    }
  };

  // Helper updates
  const updateSettings = (field: string, value: any) => {
    if (!data) return;
    setData({
      ...data,
      settings: { ...data.settings, [field]: value },
    });
  };

  const updatePractice = (index: number, field: string, value: any) => {
    if (!data) return;
    const newPractices = [...data.practices];
    newPractices[index] = { ...newPractices[index], [field]: value };
    setData({ ...data, practices: newPractices });
  };

  const deleteProject = (id: string) => {
    if (!data || !confirm("Are you sure you want to delete this project?")) return;
    setData({
      ...data,
      projects: data.projects.filter((p) => p.id !== id),
    });
  };

  const saveProjectModal = (project: ProjectItem) => {
    if (!data) return;
    const exists = data.projects.some((p) => p.id === project.id);
    let newProjects = [];
    if (exists) {
      newProjects = data.projects.map((p) => (p.id === project.id ? project : p));
    } else {
      newProjects = [project, ...data.projects];
    }
    setData({ ...data, projects: newProjects });
    setIsProjectModalOpen(false);
    setEditingProject(null);
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#11100f] text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md p-8 rounded-2xl bg-[#1c1a18] border border-white/10 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-mono text-lg font-bold">Studio Content Management</h1>
              <p className="font-mono text-xs text-white/50">Restricted Access · Address Only</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-mono text-xs text-white/70 mb-2">
                Enter Master Access PIN / Password
              </label>
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Default: maruthi2026"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:border-blue-500 focus:outline-none font-mono text-sm text-white"
                autoFocus
              />
            </div>

            {authError && (
              <p className="font-mono text-xs text-red-400 bg-red-900/20 border border-red-500/30 p-2.5 rounded-lg">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-mono text-sm font-semibold tracking-wide text-white transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10 text-center font-mono text-[11px] text-white/40">
            Kola Gokul Maruthi · Studio Secret Address
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#11100f] text-white flex items-center justify-center font-mono text-sm">
        Loading CMS Data...
      </div>
    );
  }

  const currentPractice = data.practices[activePracticeIndex] || data.practices[0];

  return (
    <div className="min-h-screen bg-[#11100f] text-white flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 bg-[#191715]/95 backdrop-blur-md border-b border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              Studio Admin · {data.settings.siteName}
            </span>
          </div>

          <a
            href={withBasePath(hasLocalDraft ? "/?preview=1" : "/")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs font-mono text-white/70 hover:text-white transition-all border border-white/10"
          >
            <Eye className="w-3 h-3" />
            <span>{hasLocalDraft ? "Preview Draft" : "View Live Portfolio"}</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {saveMessage && (
            <span className="font-mono text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/40 px-3 py-1 rounded-full flex items-center gap-1.5 animate-fadeIn">
              <CheckCircle className="w-3.5 h-3.5" />
              {saveMessage}
            </span>
          )}

          <button
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-medium transition-all border border-white/10"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Preview</span>
          </button>

          <button
            onClick={handlePublishGithub}
            disabled={isSaving}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-600/30 disabled:opacity-50"
          >
            <Github className="w-3.5 h-3.5" />
            <span>{isSaving ? "Publishing..." : "Publish to GitHub"}</span>
          </button>

          <button
            onClick={handleLogout}
            title="Lock session"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Admin Body */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-[#161413] border-r border-white/10 p-4 space-y-1">
          {[
            { id: "projects", label: "Projects & Media", icon: FolderKanban },
            { id: "practices", label: "Practices & Colors", icon: Palette },
            { id: "profile", label: "Profile & SEO", icon: User },
            { id: "process", label: "Process & Proof", icon: ShieldCheck },
            { id: "publish", label: "GitHub Publish & Export", icon: Github },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-xs font-medium transition-all text-left ${
                  isActive
                    ? "bg-blue-600/15 text-blue-400 border border-blue-500/30 font-bold"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-6 mt-6 border-t border-white/10 px-4 font-mono text-[11px] text-white/40 space-y-1">
            <div>Secret Route: <code className="text-white/60">/admin</code></div>
            <div>Password: <code className="text-white/60">maruthi2026</code></div>
            <div className="pt-2 text-[10px]">No link in public UI (hidden)</div>
          </div>
        </aside>

        {/* Tab Content Area */}
        <main className="flex-1 p-6 md:p-10 max-w-6xl overflow-y-auto">
          {/* TAB 1: PROJECTS & MEDIA */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h2 className="font-mono text-xl font-bold">Portfolio Productions ({data.projects.length})</h2>
                  <p className="font-mono text-xs text-white/50 mt-1">
                    Manage videos, aspect ratios (9:16 Shorts vs 16:9 Longs), posters, and performance metrics
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingProject({
                      id: "p-" + Date.now(),
                      slug: "new-production-" + Date.now(),
                      title: "New Project",
                      clientName: "Client Name",
                      category: "DTC Ads",
                      practiceKey: "mg",
                      format: "short",
                      year: new Date().getFullYear(),
                      duration: "0:30",
                      results: "ROAS +3.5x",
                      description: "Project description and hook strategy.",
                      videoSource: "youtube",
                      videoUrl: "https://www.youtube.com/watch?v=wo6QF1QOaJE",
                      resolvedPoster: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
                      featured: true,
                    });
                    setIsProjectModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-mono text-xs font-semibold text-white transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Production</span>
                </button>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-xl bg-[#1c1a18] border border-white/10 flex flex-col justify-between hover:border-white/20 transition-all space-y-3"
                  >
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-black/50 border border-white/5">
                      <img
                        src={withBasePath(project.resolvedPoster || "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80")}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 flex gap-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/80 text-white font-bold">
                          {project.format === "short" ? "9:16 Short" : "16:9 Long"}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-600/80 text-white">
                          {project.practiceKey.toUpperCase()}
                        </span>
                      </div>
                      {project.results && (
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-600 text-white font-bold">
                          {project.results}
                        </div>
                      )}
                    </div>

                    <div>
                      <div className="font-mono text-[11px] text-white/50">{project.clientName} · {project.category}</div>
                      <h4 className="font-mono text-base font-bold text-white mt-0.5">{project.title}</h4>
                      <p className="font-mono text-xs text-white/60 line-clamp-2 mt-1">{project.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-xs">
                      <button
                        onClick={() => {
                          setEditingProject({ ...project });
                          setIsProjectModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-medium"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => deleteProject(project.id)}
                        className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PRACTICES & COLORS */}
          {activeTab === "practices" && (
            <div className="space-y-8">
              <div className="pb-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-mono text-xl font-bold">Practices & Color Themes ({data.practices.length})</h2>
                  <p className="font-mono text-xs text-white/50 mt-1">
                    Control all sections (Motion Graphics, AI Video, Video Editor, Cinematography), metrics, tools &amp; skills, and live palettes
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
                  {data.practices.map((p, idx) => (
                    <button
                      key={p.key}
                      onClick={() => setActivePracticeIndex(idx)}
                      className={`px-4 py-2 rounded-lg font-mono text-xs font-semibold transition-all ${
                        activePracticeIndex === idx
                          ? "bg-blue-600 text-white shadow-md"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Practice Configuration Form */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Practice Name</label>
                    <input
                      type="text"
                      value={currentPractice.name}
                      onChange={(e) => updatePractice(activePracticeIndex, "name", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Title</label>
                    <input
                      type="text"
                      value={currentPractice.gateTitle}
                      onChange={(e) => updatePractice(activePracticeIndex, "gateTitle", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Number</label>
                    <input
                      type="text"
                      value={currentPractice.gateNumber}
                      onChange={(e) => updatePractice(activePracticeIndex, "gateNumber", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                </div>

                {/* Color System */}
                <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-4">
                  <h3 className="font-mono text-sm font-bold flex items-center gap-2">
                    <Palette className="w-4 h-4 text-blue-400" />
                    Color Palette (Live CSS Variables for this Practice)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Primary Accent (Box Fill)</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={currentPractice.accent}
                          onChange={(e) => updatePractice(activePracticeIndex, "accent", e.target.value)}
                          className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                        />
                        <input
                          type="text"
                          value={currentPractice.accent}
                          onChange={(e) => updatePractice(activePracticeIndex, "accent", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Hover Screen Tint</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={currentPractice.hoverBg || "#C6D0EB"}
                          onChange={(e) => updatePractice(activePracticeIndex, "hoverBg", e.target.value)}
                          className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                        />
                        <input
                          type="text"
                          value={currentPractice.hoverBg || "#C6D0EB"}
                          onChange={(e) => updatePractice(activePracticeIndex, "hoverBg", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Deep Accent</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={currentPractice.accentDeep}
                          onChange={(e) => updatePractice(activePracticeIndex, "accentDeep", e.target.value)}
                          className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                        />
                        <input
                          type="text"
                          value={currentPractice.accentDeep}
                          onChange={(e) => updatePractice(activePracticeIndex, "accentDeep", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Lift Accent</label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={currentPractice.accentLift}
                          onChange={(e) => updatePractice(activePracticeIndex, "accentLift", e.target.value)}
                          className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                        />
                        <input
                          type="text"
                          value={currentPractice.accentLift}
                          onChange={(e) => updatePractice(activePracticeIndex, "accentLift", e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gate Description & Hero Headlines */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Gate Card Description</label>
                      <input
                        type="text"
                        value={currentPractice.gateDescription}
                        onChange={(e) => updatePractice(activePracticeIndex, "gateDescription", e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-white/70 mb-2">Hero Portrait Image URL</label>
                      <input
                        type="text"
                        value={currentPractice.heroImage?.url || ""}
                        onChange={(e) =>
                          updatePractice(activePracticeIndex, "heroImage", {
                            ...currentPractice.heroImage,
                            url: e.target.value,
                          })
                        }
                        placeholder="/images/hero-portrait.png or https://..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Hero Subheadline</label>
                    <textarea
                      rows={3}
                      value={currentPractice.heroSub}
                      onChange={(e) => updatePractice(activePracticeIndex, "heroSub", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white leading-relaxed"
                    />
                  </div>

                  <TagListEditor
                    label="Client Brands (comma-separated for marquee ticker)"
                    helperText="Type commas/spaces freely or click Add"
                    items={currentPractice.clients || []}
                    syncKey={`clients-${currentPractice.key}-${draftRevision}`}
                    onChange={(next) => updatePractice(activePracticeIndex, "clients", next)}
                    placeholder="e.g. What Works Agency, Gokul Editz, Acme Corp"
                    addPlaceholder="Add client brand..."
                  />
                </div>

                {/* Tools & Skills Editor (Per Practice) */}
                <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-6">
                  <div>
                    <h3 className="font-mono text-sm font-bold">Tools &amp; Skills Showcase ({currentPractice.name})</h3>
                    <p className="font-mono text-[11px] text-white/50 mt-1">
                      Add, rename, or remove tools and skills shown on this practice&apos;s page.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="p-4 rounded-xl bg-black/35 border border-white/5 space-y-4">
                      <div>
                        <label className="block font-mono text-[11px] text-white/60 mb-1.5">Tools Section Heading</label>
                        <input
                          type="text"
                          value={currentPractice.toolsLabel || "Tools & Software"}
                          onChange={(e) => updatePractice(activePracticeIndex, "toolsLabel", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                      <TagListEditor
                        label="Tools / Tech Stack"
                        helperText="Shown with brand logos on the Tools grid"
                        items={currentPractice.tools || []}
                        syncKey={`tools-${currentPractice.key}-${draftRevision}`}
                        onChange={(next) => updatePractice(activePracticeIndex, "tools", next)}
                        placeholder="e.g. Adobe After Effects, TypeScript, Next.js"
                        addPlaceholder="Add tool..."
                        showToolIcons
                        accentColor={currentPractice.accent}
                      />
                    </div>

                    <div className="p-4 rounded-xl bg-black/35 border border-white/5 space-y-4">
                      <div>
                        <label className="block font-mono text-[11px] text-white/60 mb-1.5">Skills Section Heading</label>
                        <input
                          type="text"
                          value={currentPractice.skillsLabel || "Core Skills"}
                          onChange={(e) => updatePractice(activePracticeIndex, "skillsLabel", e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                      <TagListEditor
                        label="Core Skills"
                        helperText="Shown in the Core Skills card"
                        items={currentPractice.skills || []}
                        syncKey={`skills-${currentPractice.key}-${draftRevision}`}
                        onChange={(next) => updatePractice(activePracticeIndex, "skills", next)}
                        placeholder="e.g. Motion Graphics, REST APIs, Color Correction"
                        addPlaceholder="Add skill..."
                      />
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-mono text-sm font-bold">
                        {currentPractice.metrics.length} Key Dashboard Metrics
                      </h3>
                      <p className="font-mono text-[11px] text-white/50 mt-0.5">
                        Customize label, value, optional prefix (+, $), and optional unit/suffix (e.g. Mo, Yrs, +, or leave blank).
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newMetrics = [
                          ...currentPractice.metrics,
                          { label: "New Metric", value: "0", prefix: "", suffix: "" },
                        ];
                        updatePractice(activePracticeIndex, "metrics", newMetrics);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-xs text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Metric</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {currentPractice.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                            Metric {mIdx + 1}
                          </span>
                          {currentPractice.metrics.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const newMetrics = currentPractice.metrics.filter((_, i) => i !== mIdx);
                                updatePractice(activePracticeIndex, "metrics", newMetrics);
                              }}
                              aria-label={`Remove metric ${mIdx + 1}`}
                              className="text-red-400/70 hover:text-red-300"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] text-white/50 mb-1">Label</label>
                          <input
                            type="text"
                            value={metric.label}
                            onChange={(e) => {
                              const newMetrics = [...currentPractice.metrics];
                              newMetrics[mIdx] = { ...newMetrics[mIdx], label: e.target.value };
                              updatePractice(activePracticeIndex, "metrics", newMetrics);
                            }}
                            className="w-full px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-white"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] text-white/50 mb-1">Value</label>
                          <input
                            type="text"
                            value={metric.value}
                            onChange={(e) => {
                              const newMetrics = [...currentPractice.metrics];
                              newMetrics[mIdx] = { ...newMetrics[mIdx], value: e.target.value };
                              updatePractice(activePracticeIndex, "metrics", newMetrics);
                            }}
                            className="w-full px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-white font-bold"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block font-mono text-[10px] text-white/50 mb-1">Prefix</label>
                            <input
                              type="text"
                              placeholder="Optional"
                              value={metric.prefix || ""}
                              onChange={(e) => {
                                const newMetrics = [...currentPractice.metrics];
                                newMetrics[mIdx] = { ...newMetrics[mIdx], prefix: e.target.value || null };
                                updatePractice(activePracticeIndex, "metrics", newMetrics);
                              }}
                              className="w-full px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] text-white/50 mb-1">Unit / Suffix</label>
                            <input
                              type="text"
                              placeholder="e.g. Yrs, +"
                              value={metric.suffix || ""}
                              onChange={(e) => {
                                const newMetrics = [...currentPractice.metrics];
                                newMetrics[mIdx] = { ...newMetrics[mIdx], suffix: e.target.value || null };
                                updatePractice(activePracticeIndex, "metrics", newMetrics);
                              }}
                              className="w-full px-2 py-1 rounded bg-white/5 border border-white/10 font-mono text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cross Sell & CTA */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Cross-Sell Heading</label>
                    <input
                      type="text"
                      value={currentPractice.crossSellHeading}
                      onChange={(e) => updatePractice(activePracticeIndex, "crossSellHeading", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Cross-Sell Button Label</label>
                    <input
                      type="text"
                      value={currentPractice.crossSellButton}
                      onChange={(e) => updatePractice(activePracticeIndex, "crossSellButton", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE & SETTINGS */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-white/10">
                <h2 className="font-mono text-xl font-bold">Profile, Contact & SEO Settings</h2>
                <p className="font-mono text-xs text-white/50 mt-1">
                  Personal details, Calendly booking link, contact email, and metadata
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Site / Brand Name</label>
                  <input
                    type="text"
                    value={data.settings.siteName}
                    onChange={(e) => updateSettings("siteName", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Owner Full Name</label>
                  <input
                    type="text"
                    value={data.settings.ownerName}
                    onChange={(e) => updateSettings("ownerName", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Professional Title</label>
                  <input
                    type="text"
                    value={data.settings.ownerTitle}
                    onChange={(e) => updateSettings("ownerTitle", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Location / Timezone</label>
                  <input
                    type="text"
                    value={data.settings.location}
                    onChange={(e) => updateSettings("location", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Contact Email</label>
                  <input
                    type="email"
                    value={data.settings.email}
                    onChange={(e) => updateSettings("email", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">Calendly / Booking Link</label>
                  <input
                    type="url"
                    value={data.settings.calendarUrl}
                    onChange={(e) => updateSettings("calendarUrl", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1c1a18] border border-white/10 font-mono text-xs text-white"
                  />
                </div>
              </div>

              {/* Gate Modal Settings */}
              <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-mono text-sm font-bold">Entrance Gate Modal</h3>
                    <p className="font-mono text-xs text-white/50">Prompt first-time visitors with the Dual-Practice chooser</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={data.settings.gateEnabled}
                    onChange={(e) => updateSettings("gateEnabled", e.target.checked)}
                    className="w-5 h-5 rounded cursor-pointer accent-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Eyebrow</label>
                    <input
                      type="text"
                      value={data.settings.gateEyebrow}
                      onChange={(e) => updateSettings("gateEyebrow", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Lede / Instructions</label>
                    <input
                      type="text"
                      value={data.settings.gateLede}
                      onChange={(e) => updateSettings("gateLede", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Portrait Image URL</label>
                    <input
                      type="text"
                      value={data.settings.gateImage?.url || ""}
                      onChange={(e) =>
                        updateSettings("gateImage", {
                          ...data.settings.gateImage,
                          url: e.target.value,
                        })
                      }
                      placeholder="/images/gate-portrait.jpg or https://..."
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Gate Headline (Line 1 / Line 2)</label>
                    <input
                      type="text"
                      value={data.settings.gateHeadline?.map((s) => s.text).join(" / ") || ""}
                      onChange={(e) =>
                        updateSettings(
                          "gateHeadline",
                          e.target.value
                            .split("/")
                            .map((part) => ({ text: part.trim(), accent: null }))
                            .filter((s) => s.text)
                        )
                      }
                      placeholder="Three practices / One editor"
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* SEO Settings */}
              <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-4">
                <h3 className="font-mono text-sm font-bold">Search Engine Optimization (SEO)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Page Title</label>
                    <input
                      type="text"
                      value={data.settings.seo.title}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            seo: { ...data.settings.seo, title: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Meta Description</label>
                    <textarea
                      rows={2}
                      value={data.settings.seo.description}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: {
                            ...data.settings,
                            seo: { ...data.settings.seo, description: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: PROCESS & TESTIMONIALS */}
          {activeTab === "process" && (
            <div className="space-y-8">
              <div className="pb-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-mono text-xl font-bold">3-Step Pipeline &amp; Guarantees</h2>
                  <p className="font-mono text-xs text-white/50 mt-1">
                    How work gets delivered for {currentPractice.name}, turnaround guarantees, and client reviews
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
                  {data.practices.map((p, idx) => (
                    <button
                      key={p.key}
                      onClick={() => setActivePracticeIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all ${
                        activePracticeIndex === idx
                          ? "bg-blue-600 text-white shadow-md"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 Step Pipeline */}
              <div className="space-y-4">
                <h3 className="font-mono text-sm font-bold">3-Step Delivery Workflow</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentPractice.processSteps?.map((step, sIdx) => (
                    <div key={sIdx} className="p-4 rounded-xl bg-[#1c1a18] border border-white/10 space-y-3">
                      <span className="font-mono text-sm font-bold text-blue-400">Step {step.number}</span>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const newSteps = [...currentPractice.processSteps];
                          newSteps[sIdx].title = e.target.value;
                          updatePractice(activePracticeIndex, "processSteps", newSteps);
                        }}
                        className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white font-bold"
                      />
                      <textarea
                        rows={3}
                        value={step.description}
                        onChange={(e) => {
                          const newSteps = [...currentPractice.processSteps];
                          newSteps[sIdx].description = e.target.value;
                          updatePractice(activePracticeIndex, "processSteps", newSteps);
                        }}
                        className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-sm font-bold">Client Reviews & Testimonials</h3>
                  <button
                    onClick={() => {
                      setData({
                        ...data,
                        testimonials: [
                          ...data.testimonials,
                          {
                            quote: "Outstanding production speed and metrics.",
                            clientName: "New Client",
                            role: "Creative Director",
                            company: "Studio",
                          },
                        ],
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-mono text-xs text-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.testimonials.map((t, tIdx) => (
                    <div key={tIdx} className="p-4 rounded-xl bg-[#1c1a18] border border-white/10 space-y-3">
                      <textarea
                        rows={3}
                        value={t.quote}
                        onChange={(e) => {
                          const newT = [...data.testimonials];
                          newT[tIdx].quote = e.target.value;
                          setData({ ...data, testimonials: newT });
                        }}
                        className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white italic"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          placeholder="Client Name"
                          value={t.clientName}
                          onChange={(e) => {
                            const newT = [...data.testimonials];
                            newT[tIdx].clientName = e.target.value;
                            setData({ ...data, testimonials: newT });
                          }}
                          className="px-2 py-1 rounded bg-black/40 border border-white/10 font-mono text-xs text-white font-bold"
                        />
                        <input
                          type="text"
                          placeholder="Role"
                          value={t.role}
                          onChange={(e) => {
                            const newT = [...data.testimonials];
                            newT[tIdx].role = e.target.value;
                            setData({ ...data, testimonials: newT });
                          }}
                          className="px-2 py-1 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                        <input
                          type="text"
                          placeholder="Company"
                          value={t.company}
                          onChange={(e) => {
                            const newT = [...data.testimonials];
                            newT[tIdx].company = e.target.value;
                            setData({ ...data, testimonials: newT });
                          }}
                          className="px-2 py-1 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: STATIC GITHUB PUBLISH & EXPORT */}
          {activeTab === "publish" && (
            <div className="space-y-8">
              <div className="pb-6 border-b border-white/10">
                <h2 className="font-mono text-xl font-bold">Static GitHub Pages Publishing</h2>
                <p className="font-mono text-xs text-white/50 mt-1">
                  Publish edits directly to your GitHub repo without Node.js—automatically triggering GitHub Pages rebuild.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#1c1a18] border border-white/10 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">GitHub Repository (owner/repo)</label>
                    <input
                      type="text"
                      value={ghRepo}
                      onChange={(e) => setGhRepo(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-white/70 mb-2">Branch</label>
                    <input
                      type="text"
                      value={ghBranch}
                      onChange={(e) => setGhBranch(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-white/70 mb-2">
                    GitHub Personal Access Token (stored privately in this browser only)
                  </label>
                  <input
                    type="password"
                    value={ghToken}
                    onChange={(e) => setGhToken(e.target.value)}
                    placeholder="github_pat_... or ghp_... (Contents: Read & Write)"
                    className="w-full px-3 py-2.5 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-white"
                  />
                  <p className="font-mono text-[11px] text-white/45 mt-2">
                    Create a Fine-grained Token in GitHub &rarr; Settings &rarr; Developer settings &rarr; Personal access tokens with Contents (Read &amp; Write) permission for this repo.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePublishGithub}
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold transition-all disabled:opacity-50"
                  >
                    <Github className="w-4 h-4" />
                    <span>{isSaving ? "Publishing..." : "Commit & Publish Live"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-mono text-xs font-medium border border-white/10 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download portfolio-content.json</span>
                  </button>

                  {hasLocalDraft && (
                    <button
                      type="button"
                      onClick={handleResetDraft}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-900/30 hover:bg-red-900/50 text-red-300 font-mono text-xs font-medium border border-red-500/30 transition-all"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Discard Local Draft</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Project Edit / Create Modal */}
      {isProjectModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#1c1a18] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5 text-white">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 className="font-mono text-lg font-bold">
                {data.projects.some((p) => p.id === editingProject.id)
                  ? "Edit Production"
                  : "Add New Production"}
              </h3>
              <button
                onClick={() => setIsProjectModalOpen(false)}
                className="font-mono text-xs text-white/50 hover:text-white"
              >
                ✕ Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Title</label>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Client Name</label>
                <input
                  type="text"
                  value={editingProject.clientName}
                  onChange={(e) => setEditingProject({ ...editingProject, clientName: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Practice</label>
                <select
                  value={editingProject.practiceKey}
                  onChange={(e) => setEditingProject({ ...editingProject, practiceKey: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                >
                  {data.practices.map((p) => (
                    <option key={p.key} value={p.key}>
                      {p.gateTitle || p.name} ({p.key})
                    </option>
                  ))}
                  <option value="mg,ve">Motion Graphics + Video Editor (mg,ve)</option>
                  <option value="ai,ve">AI Video + Video Editor (ai,ve)</option>
                  <option value="ve,cine">Video Editor + Cinematography (ve,cine)</option>
                  <option value="mg,ve,cine">Motion Graphics + Video Editor + Cinematography (mg,ve,cine)</option>
                  <option value="ve,mg">Video Editor + Motion Graphics (ve,mg)</option>
                  <option value="both">All Practices (both)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Format Aspect Ratio</label>
                <select
                  value={editingProject.format}
                  onChange={(e) => setEditingProject({ ...editingProject, format: e.target.value as any })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                >
                  <option value="short">9:16 Vertical Short-form</option>
                  <option value="long">16:9 Landscape Long-form</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Category</label>
                <input
                  type="text"
                  value={editingProject.category}
                  onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Key Result Badge</label>
                <input
                  type="text"
                  placeholder="e.g. ROAS +3.2x or 1.4M Views"
                  value={editingProject.results || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, results: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Video Source Type</label>
                <select
                  value={editingProject.videoSource}
                  onChange={(e) => setEditingProject({ ...editingProject, videoSource: e.target.value as any })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                >
                  <option value="youtube">YouTube</option>
                  <option value="vimeo">Vimeo</option>
                  <option value="direct">Direct MP4 URL</option>
                  <option value="embed">Custom HTML Embed</option>
                  <option value="none">Project / Live Link Only (No Video)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Duration</label>
                <input
                  type="text"
                  placeholder="0:30"
                  value={editingProject.duration || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, duration: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>
            </div>

            {editingProject.videoSource !== "none" && (
              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Video URL</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={editingProject.videoUrl || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, videoUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">Live Demo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={editingProject.liveUrl || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-white/70 mb-1">GitHub / Source Repo URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={editingProject.repoUrl || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, repoUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
                />
              </div>
            </div>

            <TagListEditor
              label="Tech Stack / Production Tools (Optional)"
              helperText="Displayed on Software Engineering & project cards"
              items={editingProject.techStack || []}
              syncKey={`modal-stack-${editingProject.id}`}
              onChange={(next) => setEditingProject({ ...editingProject, techStack: next })}
              placeholder="e.g. Next.js, TypeScript, Tailwind CSS"
              addPlaceholder="Add stack item..."
            />

            <div>
              <label className="block font-mono text-xs text-white/70 mb-1">Poster Thumbnail Image URL</label>
              <input
                type="text"
                value={editingProject.resolvedPoster}
                onChange={(e) => setEditingProject({ ...editingProject, resolvedPoster: e.target.value })}
                className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-white/70 mb-1">Description</label>
              <textarea
                rows={3}
                value={editingProject.description || ""}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 font-mono text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsProjectModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 font-mono text-xs text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => saveProjectModal(editingProject)}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 font-mono text-xs font-semibold text-white shadow-md"
              >
                Save Production
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
