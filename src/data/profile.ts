import { skills } from "@/data/skills";
import type { Profile } from "@/types/profile";

export const profile = {
  fullName: "RAKOTONIRINA Nandrianina Fitahiana Joachim",
  displayName: "Fitahiana",
  role: "Développeur Full Stack",
  location: "Antananarivo, Madagascar",
  availability: "available",
  contacts: {
    email: "rakotonirinafitahiana85@gmail.com",
    phone: { display: "+261 34 66 926 54", href: "tel:+261346692654" },
    whatsapp: { href: "https://wa.me/261346692654" },
  },
  links: {
    github: "https://github.com/fitahiana33",
    linkedin: null,
    cv: "/documents/cv.pdf",
    photo: "/images/profile/profil.jpeg",
    location: "https://www.openstreetmap.org/search?query=Antananarivo%2C%20Madagascar",
  },
  technologies: skills
    .filter((category) => category.id !== "architecture")
    .flatMap((category) => category.skills.map((skill) => skill.name)),
} satisfies Profile;

export const profilePhotoFallback = "/images/profile/placeholder.svg";
