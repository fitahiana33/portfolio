import type { Skill, SkillCategory, SkillCategoryId, SkillCategorySize } from "@/types/skills";

const logos: Readonly<Record<string, NonNullable<Skill["logo"]>>> = {
  JavaScript: "/icons/skills/javascript.svg",
  TypeScript: "/icons/skills/typescript.svg",
  Python: "/icons/skills/python.svg",
  PHP: "/icons/skills/php.svg",
  React: "/icons/skills/react.svg",
  "Next.js": "/icons/skills/nextdotjs.svg",
  "Tailwind CSS": "/icons/skills/tailwindcss.svg",
  CSS: "/icons/skills/css.svg",
  HTML: "/icons/skills/html5.svg",
  FastAPI: "/icons/skills/fastapi.svg",
  Laravel: "/icons/skills/laravel.svg",
  Symfony: "/icons/skills/symfony.svg",
  "Spring Boot": "/icons/skills/springboot.svg",
  Flutter: "/icons/skills/flutter.svg",
  PostgreSQL: "/icons/skills/postgresql.svg",
  MySQL: "/icons/skills/mysql.svg",
  MariaDB: "/icons/skills/mariadb.svg",
  Docker: "/icons/skills/docker.svg",
  Git: "/icons/skills/git.svg",
  GitHub: "/icons/skills/github.svg",
  Linux: "/icons/skills/linux.svg",
  n8n: "/icons/skills/n8n.svg",
};

function category(id: SkillCategoryId, size: SkillCategorySize, names: readonly string[]): SkillCategory {
  return { id, size, skills: names.map((name) => ({ name, ...(logos[name] ? { logo: logos[name] } : {}) })) };
}

export const skills: readonly SkillCategory[] = [
  category("languages", "standard", ["JavaScript", "TypeScript", "Python", "PHP", "Java", "SQL"]),
  category("frontend", "wide", ["React", "Vue.js", "Next.js", "Tailwind CSS", "HTML", "CSS"]),
  category("backend", "standard", ["FastAPI", "Laravel", "Symfony", "Spring Boot"]),
  category("mobile", "standard", ["Flutter"]),
  category("databases", "standard", ["PostgreSQL", "MySQL", "MariaDB", "Oracle"]),
  category("devops", "standard", ["Docker", "Git", "GitHub", "Linux"]),
  category("automation", "standard", ["n8n"]),
  {
    id: "architecture",
    size: "wide",
    skills: [
      { name: "REST API", translationKey: "restApi" },
      { name: "RBAC" },
      { name: "JWT" },
      { name: "Architecture multicouche", translationKey: "layeredArchitecture" },
      { name: "Tests automatisés", translationKey: "automatedTesting" },
      { name: "Modélisation de bases de données", translationKey: "databaseModeling" },
    ],
  },
];
