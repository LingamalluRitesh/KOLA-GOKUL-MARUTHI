"use client";

import React from "react";

interface ToolLogoProps {
  name: string;
  accent?: string;
  size?: "xs" | "sm" | "md";
}

interface ToolMeta {
  role: string;
  bg: string;
  border?: string;
  render: () => React.ReactNode;
}

function getAdobeTile(code: string, bg: string, fg: string) {
  return (
    <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill={bg} />
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="7"
        stroke={fg}
        strokeOpacity="0.28"
        strokeWidth="1.2"
        fill="none"
      />
      <text
        x="18"
        y="23"
        textAnchor="middle"
        fill={fg}
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="15"
        letterSpacing="-0.5"
      >
        {code}
      </text>
    </svg>
  );
}

export function getToolMeta(name: string, accent = "#013CD8"): ToolMeta {
  const n = name.toLowerCase().trim();

  // Adobe Creative Suite
  if (n.includes("after effects") || n === "ae") {
    return {
      role: "Motion & VFX",
      bg: "#00005B",
      render: () => getAdobeTile("Ae", "#00005B", "#9999FF"),
    };
  }
  if (n.includes("premiere") || n === "pr") {
    return {
      role: "Video Editing",
      bg: "#00005B",
      render: () => getAdobeTile("Pr", "#00005B", "#EA77FF"),
    };
  }
  if (n.includes("photoshop") || n === "ps") {
    return {
      role: "Design & Retouch",
      bg: "#001E36",
      render: () => getAdobeTile("Ps", "#001E36", "#31A8FF"),
    };
  }
  if (n.includes("illustrator") || n === "ai") {
    return {
      role: "Vector Graphics",
      bg: "#330000",
      render: () => getAdobeTile("Ai", "#330000", "#FF9A00"),
    };
  }
  if (n.includes("audition") || n === "au") {
    return {
      role: "Audio Mastering",
      bg: "#002620",
      render: () => getAdobeTile("Au", "#002620", "#42F5B3"),
    };
  }
  if (n.includes("lightroom") || n === "lr") {
    return {
      role: "Color & Photo",
      bg: "#001E36",
      render: () => getAdobeTile("Lr", "#001E36", "#31A8FF"),
    };
  }

  // Color / Editing / Design Tools
  if (n.includes("davinci") || n.includes("resolve")) {
    return {
      role: "Color & Finishing",
      bg: "#161B22",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#18181B" />
          <circle cx="18" cy="11.5" r="4.5" fill="#F97316" />
          <circle cx="12.2" cy="21.5" r="4.5" fill="#22C55E" />
          <circle cx="23.8" cy="21.5" r="4.5" fill="#3B82F6" />
          <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
        </svg>
      ),
    };
  }
  if (n.includes("canva")) {
    return {
      role: "Brand Design",
      bg: "#00C4CC",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="canvaG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <rect width="36" height="36" rx="8" fill="url(#canvaG)" />
          <path
            d="M23.5 22.8c-1.2 1.6-3 2.5-5.2 2.5-4 0-6.8-3.1-6.8-7.3s2.9-7.3 6.8-7.3c2.2 0 3.9.9 5.1 2.4l-2.3 1.9c-.7-.9-1.6-1.4-2.8-1.4-2.2 0-3.6 1.8-3.6 4.4s1.5 4.4 3.6 4.4c1.2 0 2.2-.5 2.9-1.4l2.3 1.8z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    };
  }
  if (n.includes("capcut")) {
    return {
      role: "Short-Form Edit",
      bg: "#111111",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#141414" />
          <path
            d="M9 12.5L23.5 18L9 23.5V20L17.5 18L9 16V12.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M27 12L13 18L27 24"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      ),
    };
  }
  if (n.includes("figma")) {
    return {
      role: "UI / Wireframes",
      bg: "#1E1E1E",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1E1E1E" />
          <path d="M14 9h4v6h-4a3 3 0 010-6z" fill="#F24E1E" />
          <path d="M18 9h4a3 3 0 010 6h-4V9z" fill="#FF7262" />
          <path d="M14 15h4v6h-4a3 3 0 010-6z" fill="#A259FF" />
          <circle cx="21" cy="18" r="3" fill="#1ABCFE" />
          <path d="M14 21h4v3a3 3 0 01-4 0v-3z" fill="#0ACF83" />
        </svg>
      ),
    };
  }
  if (n.includes("blender")) {
    return {
      role: "3D & Modeling",
      bg: "#1D2430",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1D2430" />
          <circle cx="19.5" cy="19.5" r="6.5" stroke="#F97316" strokeWidth="3.2" fill="none" />
          <circle cx="19.5" cy="19.5" r="2.6" fill="#38BDF8" />
          <path d="M15 14L20 9.5M12 19.5H7.5M14 14L8.5 14" stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      ),
    };
  }

  // AI Video / GenAI Tools
  if (n.includes("runway")) {
    return {
      role: "AI Video Gen",
      bg: "#0D0D12",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#111116" />
          <path d="M9 12h12a4.5 4.5 0 010 9H15l8 5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="25.5" cy="12" r="2.2" fill="#38BDF8" />
        </svg>
      ),
    };
  }
  if (n.includes("kling")) {
    return {
      role: "AI Motion Engine",
      bg: "#121629",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="klingG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect width="36" height="36" rx="8" fill="#111428" />
          <polygon points="18,7 28,13 28,23 18,29 8,23 8,13" stroke="url(#klingG)" strokeWidth="2.2" fill="none" />
          <path d="M14 13v10M22 13l-5.5 5L22 23" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    };
  }
  if (n.includes("elevenlabs") || n.includes("eleven")) {
    return {
      role: "AI Voice & Audio",
      bg: "#111111",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#111111" />
          <rect x="12.5" y="10" width="3.8" height="16" rx="1.2" fill="#FFFFFF" />
          <rect x="19.7" y="10" width="3.8" height="16" rx="1.2" fill="#FFFFFF" />
        </svg>
      ),
    };
  }
  if (n.includes("openai") || n.includes("chatgpt") || n.includes("sora") || n.includes("veo")) {
    return {
      role: "Generative AI",
      bg: "#10A37F",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F172A" />
          <circle cx="18" cy="18" r="8" stroke="#10B981" strokeWidth="2" strokeDasharray="3.2 2" fill="none" />
          <path d="M18 11v14M11 18h14" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    };
  }
  if (n.includes("midjourney")) {
    return {
      role: "AI Imagery",
      bg: "#172554",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F172A" />
          <path d="M10 24c4-5 6-11 6-14 3 4 4 9 3 14m4-11c3 3 4 7 3 11" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M8 25h20" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    };
  }

  // Software Engineering Tools
  if (n.includes("typescript") || n === "ts") {
    return {
      role: "Type-Safe Code",
      bg: "#3178C6",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#3178C6" />
          <text
            x="25.5"
            y="28"
            textAnchor="end"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="14.5"
          >
            TS
          </text>
        </svg>
      ),
    };
  }
  if (n.includes("javascript") || n === "js") {
    return {
      role: "Web Language",
      bg: "#F7DF1E",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#F7DF1E" />
          <text
            x="26"
            y="28"
            textAnchor="end"
            fill="#141311"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="14.5"
          >
            JS
          </text>
        </svg>
      ),
    };
  }
  if (n.includes("react")) {
    return {
      role: "UI Library",
      bg: "#161B22",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#161D29" />
          <circle cx="18" cy="18" r="2.3" fill="#61DAFB" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" transform="rotate(60 18 18)" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
          <ellipse cx="18" cy="18" rx="10.5" ry="4.2" transform="rotate(120 18 18)" stroke="#61DAFB" strokeWidth="1.5" fill="none" />
        </svg>
      ),
    };
  }
  if (n.includes("next.js") || n.includes("nextjs")) {
    return {
      role: "Full-Stack Framework",
      bg: "#09090B",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#09090B" />
          <circle cx="18" cy="18" r="10.5" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" fill="none" />
          <path d="M13 24V12l11.5 14M23 12v8.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ),
    };
  }
  if (n.includes("tailwind")) {
    return {
      role: "Utility Styling",
      bg: "#0F172A",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F172A" />
          <path
            d="M18 11.5c-3 0-4.9 1.5-5.6 4.5 1.1-1.5 2.4-2.1 3.9-1.7.8.2 1.4.8 2 1.5 1 1 2.2 2.2 4.8 2.2 3 0 4.9-1.5 5.6-4.5-1.1 1.5-2.4 2.1-3.9 1.7-.8-.2-1.4-.8-2-1.5-1-1-2.2-2.2-4.8-2.2zm-5.6 7c-3 0-4.9 1.5-5.6 4.5 1.1-1.5 2.4-2.1 3.9-1.7.8.2 1.4.8 2 1.5 1 1 2.2 2.2 4.8 2.2 3 0 4.9-1.5 5.6-4.5-1.1 1.5-2.4 2.1-3.9 1.7-.8-.2-1.4-.8-2-1.5-1-1-2.2-2.2-4.8-2.2z"
            fill="#38BDF8"
          />
        </svg>
      ),
    };
  }
  if (n.includes("node")) {
    return {
      role: "Backend Runtime",
      bg: "#162619",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#142318" />
          <polygon points="18,7 27.5,12.5 27.5,23.5 18,29 8.5,23.5 8.5,12.5" fill="#5FA04E" />
          <text
            x="18"
            y="21.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="10.5"
          >
            JS
          </text>
        </svg>
      ),
    };
  }
  if (n.includes("python")) {
    return {
      role: "Automation & API",
      bg: "#162133",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#152030" />
          <path d="M17.8 9c-4 0-3.7 1.7-3.7 1.7v2h4v1h-5.6S9 13.4 9 17.8s2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.5-2.6h4.2s2.4 0 2.4-2.3V11s.4-2-4.5-2zm-1.6 1.5a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3776AB" />
          <path d="M18.2 27c4 0 3.7-1.7 3.7-1.7v-2h-4v-1h5.6s3.5.3 3.5-4.1-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.6-2.5 2.6h-4.2s-2.4 0-2.4 2.3V25s-.4 2 4.5 2zm1.6-1.5a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#FFD343" />
        </svg>
      ),
    };
  }
  if (n.includes("github") || n.includes("git")) {
    const isHub = n.includes("github");
    return {
      role: isHub ? "Git & CI/CD" : "Version Control",
      bg: isHub ? "#181717" : "#F05032",
      render: () =>
        isHub ? (
          <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
            <rect width="36" height="36" rx="8" fill="#181717" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M18 8.5a9.5 9.5 0 00-3 18.5c.48.09.65-.2.65-.46v-1.78c-2.65.58-3.21-1.12-3.21-1.12-.43-1.1-1.06-1.4-1.06-1.4-.87-.59.07-.58.07-.58.96.07 1.46.98 1.46.98.85 1.46 2.24 1.04 2.78.79.09-.61.33-1.04.6-1.28-2.12-.24-4.35-1.06-4.35-4.71 0-1.04.37-1.89.98-2.56-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.62.98a9.1 9.1 0 014.77 0c1.82-1.24 2.61-.98 2.61-.98.52 1.31.19 2.28.1 2.52.61.67.98 1.52.98 2.56 0 3.66-2.23 4.46-4.36 4.7.34.3.65.88.65 1.77v2.62c0 .26.17.56.66.46A9.5 9.5 0 0018 8.5z"
              fill="#FFFFFF"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
            <rect width="36" height="36" rx="8" fill="#F05032" />
            <circle cx="14" cy="13" r="2.2" fill="#FFFFFF" />
            <circle cx="14" cy="23" r="2.2" fill="#FFFFFF" />
            <circle cx="22.5" cy="18" r="2.2" fill="#FFFFFF" />
            <path d="M14 15v6M15.8 14.5l4.8 2.6" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        ),
    };
  }
  if (n.includes("html")) {
    return {
      role: "Web Markup",
      bg: "#E34F26",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#E34F26" />
          <text x="18" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontWeight="800" fontSize="13">
            &lt;/&gt;
          </text>
        </svg>
      ),
    };
  }
  if (n.includes("css")) {
    return {
      role: "Web Styling",
      bg: "#1572B6",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1572B6" />
          <text x="18" y="23" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="12.5">
            CSS
          </text>
        </svg>
      ),
    };
  }
  if (n.includes("docker")) {
    return {
      role: "Containers",
      bg: "#2496ED",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0B2942" />
          <rect x="9" y="15" width="4" height="3.5" fill="#2496ED" />
          <rect x="14" y="15" width="4" height="3.5" fill="#2496ED" />
          <rect x="19" y="15" width="4" height="3.5" fill="#2496ED" />
          <rect x="14" y="10.5" width="4" height="3.5" fill="#38BDF8" />
          <path d="M7.5 20.5h19c-.8 4-3.7 6.5-8.5 6.5-5.5 0-9.5-2.5-10.5-6.5z" fill="#2496ED" />
        </svg>
      ),
    };
  }
  if (n.includes("vs code") || n.includes("vscode")) {
    return {
      role: "Code Editor",
      bg: "#007ACC",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F263A" />
          <path d="M24.5 9l4 2v14l-4 2-12-11-3.5 2.7-1.8-1.2 4.3-4.5-4.3-4.5 1.8-1.2 3.5 2.7L24.5 9z" fill="#007ACC" />
        </svg>
      ),
    };
  }
  if (n.includes("postgres") || n.includes("sql") || n.includes("mongo") || n.includes("database")) {
    const isMongo = n.includes("mongo");
    return {
      role: "Database",
      bg: isMongo ? "#13AA52" : "#336791",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill={isMongo ? "#0B2E1A" : "#162A3E"} />
          <ellipse cx="18" cy="12" rx="8" ry="3.2" stroke={isMongo ? "#34D399" : "#60A5FA"} strokeWidth="2" fill="none" />
          <path d="M10 12v12c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V12M10 18c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2" stroke={isMongo ? "#34D399" : "#60A5FA"} strokeWidth="2" fill="none" />
        </svg>
      ),
    };
  }
  if (n.includes("firebase")) {
    return {
      role: "Cloud Backend",
      bg: "#1B1712",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1F1912" />
          <polygon points="11,24 14.5,10 19.5,18" fill="#FFA000" />
          <polygon points="11,24 23,13 25,24 18,28" fill="#FFCA28" />
        </svg>
      ),
    };
  }
  if (n.includes("vercel")) {
    return {
      role: "Hosting / Edge",
      bg: "#09090B",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#09090B" />
          <polygon points="18,10 27,25 9,25" fill="#FFFFFF" />
        </svg>
      ),
    };
  }
  if (n.includes("java") || n.includes("c++") || n.includes("rust") || n === "go") {
    const label = n.includes("c++") ? "C++" : n.includes("rust") ? "RS" : n === "go" ? "GO" : "JV";
    return {
      role: "Systems Language",
      bg: "#1E1B2E",
      render: () => getAdobeTile(label, "#1E1B2E", "#E2E8F0"),
    };
  }

  // Cinematography, Camera & Color Tools
  if (n.includes("sony") || n.includes("camera") || n.includes("arri") || n.includes("red") || n.includes("blackmagic")) {
    return {
      role: "Cinema Camera System",
      bg: "#1A1715",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#181512" />
          <circle cx="18" cy="18" r="9.5" stroke="#F59E0B" strokeWidth="1.8" fill="none" />
          <circle cx="18" cy="18" r="5" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.5" fill="none" />
          <circle cx="18" cy="18" r="2" fill="#F59E0B" />
          <circle cx="27.5" cy="9.5" r="1.4" fill="#EF4444" />
        </svg>
      ),
    };
  }
  if (n.includes("gimbal") || n.includes("ronin") || n.includes("rig") || n.includes("stabilizer")) {
    return {
      role: "Camera Stabilization",
      bg: "#1E1A16",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1C1917" />
          <path d="M18 8v7M11 25h14M18 15a6 6 0 100 6" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
        </svg>
      ),
    };
  }
  if (n.includes("lut") || n.includes("grading") || n.includes("color")) {
    return {
      role: "DI & Color Pipeline",
      bg: "#1F1612",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1D1612" />
          <path d="M10 24c4-9 12-9 16-12" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <circle cx="12" cy="13" r="2.2" fill="#EF4444" />
          <circle cx="18" cy="11.5" r="2.2" fill="#22C55E" />
          <circle cx="24" cy="13" r="2.2" fill="#3B82F6" />
        </svg>
      ),
    };
  }
  if (n.includes("final cut") || n === "fcpx") {
    return {
      role: "Cinema NLE",
      bg: "#18181B",
      render: () => (
        <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#18181B" />
          <polygon points="10,10 26,10 22,16 14,16" fill="#F59E0B" />
          <rect x="11" y="17" width="14" height="9" rx="2" fill="#E4E4E7" />
        </svg>
      ),
    };
  }

  // Fallback Styled Monogram Tile for any custom tool typed in /admin
  const words = name.trim().split(/\s+/).filter(Boolean);
  const monogram =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : name.trim().slice(0, 2).toUpperCase() || "TL";

  return {
    role: "Studio Tool",
    bg: accent,
    render: () => (
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill={accent} />
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="7"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1"
          fill="none"
        />
        <text
          x="18"
          y="22.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="monospace"
          fontWeight="800"
          fontSize="13.5"
        >
          {monogram}
        </text>
      </svg>
    ),
  };
}

export function ToolLogo({ name, accent = "#013CD8", size = "md" }: ToolLogoProps) {
  const meta = getToolMeta(name, accent);
  const dims =
    size === "xs"
      ? "w-5 h-5 rounded-md"
      : size === "sm"
        ? "w-7 h-7 rounded-lg"
        : "w-9 h-9 sm:w-10 sm:h-10 rounded-xl";

  return (
    <div
      className={`${dims} overflow-hidden shrink-0 shadow-sm ring-1 ring-black/10 group-hover:scale-110 transition-transform duration-300`}
    >
      {meta.render()}
    </div>
  );
}
