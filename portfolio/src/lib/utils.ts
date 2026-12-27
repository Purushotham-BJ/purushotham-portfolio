import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
  });
}

export function getContrastColor(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "#000000";
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#000000" : "#FFFFFF";
}

export const TECH_COLORS: Record<string, string> = {
  Docker: "#2496ED",
  Kubernetes: "#326CE5",
  AWS: "#FF9900",
  Jenkins: "#D33833",
  MongoDB: "#47A248",
  "Python Flask": "#000000",
  "Node.js": "#339933",
  "Express.js": "#000000",
  MySQL: "#4479A1",
  "React.js": "#61DAFB",
  "Chart.js": "#FF6384",
  Java: "#ED8B00",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  "Spring Boot": "#6DB33F",
  "Tailwind CSS": "#06B6D4",
  Git: "#F05032",
  GitHub: "#181717",
  Linux: "#FCC624",
};
