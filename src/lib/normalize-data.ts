import defaultData from "@/data/portfolio-content.json";
import { PortfolioData, PracticeConfig, ProjectItem } from "@/types/portfolio";

/**
 * Normalizes loaded/draft portfolio JSON so legacy portrait paths are repaired,
 * removed sections (like "se") do not linger from older browser drafts,
 * and tools/skills arrays exist without wiping edits.
 */
export function normalizePortfolioData(parsed: PortfolioData): PortfolioData {
  const legacyPortrait = "/images/maruthi-portrait.png";
  const defaults = defaultData as unknown as PortfolioData;
  const defaultPracticeByKey = new Map(
    (defaults.practices || []).map((p) => [p.key, p])
  );

  const practices: PracticeConfig[] = (parsed.practices || [])
    .filter((p) => p.key !== "se")
    .map((p) => {
      const def = defaultPracticeByKey.get(p.key);
      return {
        ...p,
        heroImage:
          p.heroImage?.url === legacyPortrait
            ? { ...p.heroImage, url: "/images/hero-portrait.png" }
            : p.heroImage,
        toolsLabel: p.toolsLabel ?? def?.toolsLabel ?? "Tools & Software",
        tools: p.tools ?? def?.tools ?? [],
        skillsLabel: p.skillsLabel ?? def?.skillsLabel ?? "Core Skills",
        skills: p.skills ?? def?.skills ?? [],
      };
    });

  const existingKeys = new Set(practices.map((p) => p.key));
  for (const defPractice of defaults.practices || []) {
    if (!existingKeys.has(defPractice.key)) {
      practices.push(defPractice);
    }
  }

  const projects: ProjectItem[] = (parsed.projects || []).filter(
    (proj) =>
      proj.practiceKey !== "se" &&
      proj.id !== "se-template-01" &&
      proj.id !== "se-template-02"
  );

  const currentGateH1 = parsed.settings?.gateHeadline?.[0]?.text;
  const gateHeadline =
    currentGateH1 === "Four practices"
      ? defaults.settings.gateHeadline
      : parsed.settings?.gateHeadline;

  return {
    ...parsed,
    settings: {
      ...parsed.settings,
      gateHeadline,
      gateImage:
        parsed.settings?.gateImage?.url === legacyPortrait
          ? { ...parsed.settings.gateImage, url: "/images/gate-portrait.png" }
          : parsed.settings.gateImage,
    },
    practices,
    projects,
  };
}
