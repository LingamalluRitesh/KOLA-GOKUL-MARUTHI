import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function withBasePath(url?: string | null): string {
  if (!url) return "";
  if (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:") ||
    url.startsWith("tel:") ||
    url.startsWith("mailto:")
  ) {
    return url;
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (base && url.startsWith("/") && !url.startsWith(base + "/") && url !== base) {
    return `${base}${url}`;
  }
  return url;
}
