export type SkillClassification = "primary" | "practiced" | "deepening";

export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "mobile"
  | "databases"
  | "devops"
  | "automation"
  | "architecture";

export type SkillCategorySize = "standard" | "wide";
export type SkillLabelId = "restApi" | "layeredArchitecture" | "automatedTesting" | "databaseModeling";

export type Skill = {
  name: string;
  translationKey?: SkillLabelId;
  /** Add a classification only when the owner has confirmed it. */
  classification?: SkillClassification;
  /** Local official logo path, if one has been supplied and verified. */
  logo?: `/icons/skills/${string}.svg`;
};

export type SkillCategory = {
  id: SkillCategoryId;
  size: SkillCategorySize;
  skills: readonly Skill[];
};
