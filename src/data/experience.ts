import type { Experience } from "@/types/experience";

export const experience: Experience = {
  id: "teko-internship",
  company: "TEKO Consulting",
  startDate: "2026-08-04",
  endDate: "2026-11-03",
  durationMonths: 3,
  locationKey: "antananarivo",
  contractTypeKey: "internship",
  companyActivityKeys: ["company-web-projects", "company-technologies"],
  projectActivityKeys: [
    "requirements-design",
    "database-modeling",
    "rest-api",
    "web-interfaces",
    "mobile-app",
    "auth-access-control",
    "containerization",
    "testing-demo-deployment",
  ],
  technologies: ["PrestaShop", "Symfony", "Laravel", "PostgreSQL", "FastAPI", "Vue.js", "TypeScript", "Flutter", "Docker"],
  projectHref: "/projects/cooperative",
};
