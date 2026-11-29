import fs from "fs";
import path from "path";
import { PortfolioData } from "@/types/portfolio";
import defaultData from "@/data/portfolio-content.json";

const DATA_FILE_PATH = path.join(process.cwd(), "src", "data", "portfolio-content.json");

export function getPortfolioData(): PortfolioData {
  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const fileData = fs.readFileSync(DATA_FILE_PATH, "utf-8");
      return JSON.parse(fileData) as PortfolioData;
    }
  } catch (error) {
    console.error("Error reading portfolio data:", error);
  }
  return defaultData as unknown as PortfolioData;
}

export function savePortfolioData(data: PortfolioData): boolean {
  try {
    const dir = path.dirname(DATA_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    return false;
  }
}
