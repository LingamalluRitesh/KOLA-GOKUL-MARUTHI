import defaultData from "@/data/portfolio-content.json";
import { PortfolioData, PracticeConfig, ProjectItem } from "@/types/portfolio";

const CINE_MIGRATION_IDS = new Set([
  "canva-short-film",
  "canva-cover-song",
  "canva-trailer-01",
  "canva-trailer-02",
  "canva-trailer-03",
]);

/**
 * Normalizes loaded/draft portfolio JSON so legacy portrait paths are repaired,
 * retired sections ("se") do not linger, newly added built-in practices ("cine")
 * backfill cleanly without overwriting existing edits, and tools/skills exist.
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
  const addedCine = !existingKeys.has("cine");
  for (const defPractice of defaults.practices || []) {
    if (!existingKeys.has(defPractice.key)) {
      practices.push(defPractice);
    }
  }

  const projects: ProjectItem[] = (parsed.projects || [])
    .filter(
      (proj) =>
        proj.practiceKey !== "se" &&
        proj.id !== "se-template-01" &&
        proj.id !== "se-template-02"
    )
    .map((proj) => {
      if (addedCine && CINE_MIGRATION_IDS.has(proj.id)) {
        const keys = (proj.practiceKey || "")
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean);
        if (!keys.includes("cine")) keys.push("cine");
        return { ...proj, practiceKey: keys.join(",") };
      }
      return proj;
    });

  const currentGateH1 = parsed.settings?.gateHeadline?.[0]?.text;
  const gateHeadline =
    currentGateH1 === "Three practices" && addedCine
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
