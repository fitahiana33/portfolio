import type { Locale } from "@/config/i18n";

export type LocalizedText = Record<Locale, string>;
export type ProjectCategory = "full-stack" | "web" | "mobile";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  category: "frontoffice" | "backoffice" | "mobile";
  source: string;
  alt: LocalizedText;
  caption?: LocalizedText;
};

export type FeatureGroup = {
  id: "frontoffice" | "backoffice" | "mobile";
  features: readonly LocalizedText[];
};

export type TechnologyGroup = {
  id: "backend" | "frontend" | "mobile" | "database" | "security" | "environment" | "tests";
  technologies: readonly string[];
};

export type ArchitectureClient = {
  id: "frontoffice" | "backoffice" | "mobile";
  title: LocalizedText;
  technology: string;
};

export type ArchitectureService = {
  id: "database" | "payment" | "smtp";
  title: LocalizedText;
  technology: string;
};

export type TechnicalChallenge = {
  id: string;
  problem: LocalizedText;
  solution: LocalizedText;
};

export type Project = {
  id: string;
  slug: string;
  shortName: string;
  title: LocalizedText;
  description: LocalizedText;
  year: number;
  projectType: LocalizedText;
  institution: string;
  hostOrganization: string;
  status: LocalizedText;
  categories: readonly ProjectCategory[];
  featuredTechnologies: readonly string[];
  cover: ProjectImage;
  context: LocalizedText;
  problem: LocalizedText;
  analysisMethod: LocalizedText;
  objectives: readonly LocalizedText[];
  featureGroups: readonly FeatureGroup[];
  architecture: {
    clients: readonly ArchitectureClient[];
    backendTitle: LocalizedText;
    backendDescription: LocalizedText;
    services: readonly ArchitectureService[];
  };
  technologyGroups: readonly TechnologyGroup[];
  challenges: readonly TechnicalChallenge[];
  contribution: readonly LocalizedText[];
  limitations: readonly LocalizedText[];
  gallery?: readonly ProjectImage[];
  links: {
    github: string;
    youtube?: string;
    youtubeId?: string;
  };
};
