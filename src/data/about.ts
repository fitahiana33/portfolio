import type { AboutHighlight } from "@/types/about";

export const aboutParagraphKeys = ["first", "second", "third"] as const;

export const aboutHighlights = [
  { id: "education", size: "standard", icon: "education" },
  { id: "company", size: "standard", icon: "company" },
  { id: "specialization", size: "wide", icon: "specialization" },
  { id: "platforms", size: "standard", icon: "platforms" },
  { id: "interests", size: "standard", icon: "interests" },
  { id: "opportunities", size: "wide", icon: "opportunities" },
] satisfies readonly AboutHighlight[];
