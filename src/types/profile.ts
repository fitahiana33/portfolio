export type Profile = {
  fullName: string;
  displayName: string;
  role: string;
  location: string;
  availability: "available" | "unavailable";
  contacts: {
    email: string;
    phone: { display: string; href: string };
    whatsapp: { href: string };
  };
  links: {
    github: string;
    linkedin: string | null;
    cv: string | null;
    photo: string | null;
    location: string;
  };
  technologies: readonly string[];
};
