export type AboutHighlightId =
  | "education"
  | "company"
  | "specialization"
  | "platforms"
  | "interests"
  | "opportunities";

export type AboutHighlight = {
  id: AboutHighlightId;
  size: "standard" | "wide" | "tall";
  icon: AboutHighlightId;
};
