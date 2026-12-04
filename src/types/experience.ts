export type ExperienceActivityKey =
  | "company-web-projects"
  | "company-technologies"
  | "requirements-design"
  | "database-modeling"
  | "rest-api"
  | "web-interfaces"
  | "mobile-app"
  | "auth-access-control"
  | "containerization"
  | "testing-demo-deployment";

export type Experience = {
  id: "teko-internship";
  company: string;
  startDate: string;
  endDate: string;
  durationMonths: number;
  locationKey: "antananarivo";
  contractTypeKey: "internship";
  companyActivityKeys: readonly Extract<ExperienceActivityKey, "company-web-projects" | "company-technologies">[];
  projectActivityKeys: readonly Exclude<ExperienceActivityKey, "company-web-projects" | "company-technologies">[];
  technologies: readonly string[];
  projectHref: "/projects/cooperative";
};
