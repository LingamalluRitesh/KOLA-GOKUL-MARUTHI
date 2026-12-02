export interface TextSegment {
  text: string;
  accent?: boolean | null;
}

export interface MetricItem {
  label: string;
  value: string;
  suffix?: string | null;
  prefix?: string | null;
}

export interface FactItem {
  label: string;
  value: string;
  note: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  clientName: string;
  role: string;
  company: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  category: string;
  practiceKey: string; // "mg" | "ai" | custom
  format: "short" | "long"; // "short" (9:16) | "long" (16:9)
  year: number;
  duration?: string | null;
  description?: string | null;
  results?: string | null; // e.g. "ROAS +3.2x" or "4.2M views"
  videoSource: "direct" | "youtube" | "vimeo" | "wistia" | "cloudinary" | "embed" | "none";
  videoUrl?: string | null;
  embedCode?: string | null;
  liveUrl?: string | null;
  repoUrl?: string | null;
  techStack?: string[];
  resolvedPoster: string;
  featured?: boolean;
}

export interface PracticeConfig {
  key: string; // e.g. "mg" | "ai" | "ve" | "se"
  name: string;
  accent: string;       // e.g. #013CD8
  accentDeep: string;   // e.g. #022F97
  accentLift: string;   // e.g. #6E93FF
  hoverBg?: string;     // e.g. #C6D0EB (Gate hover tint)
  gateNumber: string;   // e.g. "01"
  gateTitle: string;    // e.g. "Motion Graphics"
  gateDescription: string;
  heroEyebrow: string[];
  heroHeadline: TextSegment[];
  heroSub: string;
  heroImage: {
    url: string;
    alt?: string;
  };
  metrics: MetricItem[];
  clientsLabel: string;
  clients: string[];
  toolsLabel?: string;
  tools?: string[];
  skillsLabel?: string;
  skills?: string[];
  workHeading: string;
  workingHeading: string;
  processSteps: ProcessStep[];
  facts: FactItem[];
  crossSellHeading: string;
  crossSellButton: string;
  targetPracticeKey: string;
  ctaEyebrow: string;
  ctaHeadline: TextSegment[];
  ctaBody: string;
  ctaPoints: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  footerTagline: string;
}

export interface SiteSettings {
  siteName: string;
  ownerName: string;
  ownerTitle: string;
  location: string;
  email: string;
  calendarUrl: string;
  gateEnabled: boolean;
  gateEyebrow: string;
  gateBadge: string;
  gateHeadline: TextSegment[];
  gateLede: string;
  gateImage?: {
    url: string;
    alt?: string;
    position?: string;
  };
  navLinks: { label: string; href: string }[];
  navCtaLabel: string;
  socials: { label: string; url: string }[];
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export interface PortfolioData {
  settings: SiteSettings;
  practices: PracticeConfig[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
}
