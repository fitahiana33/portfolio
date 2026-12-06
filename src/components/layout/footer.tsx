"use client";

import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { profile } from "@/data/profile";

export function Footer() {
  const pathname = usePathname();
  const { dictionary } = useLocale();
  const copy = dictionary.footer;
  const copyrightYearRef = useRef<HTMLSpanElement>(null);
  const links = [
    { id: "about", label: dictionary.navigation.about },
    { id: "skills", label: dictionary.navigation.skills },
    { id: "projects", label: dictionary.navigation.projects },
    { id: "experience", label: dictionary.navigation.experience },
    { id: "education", label: copy.education },
    { id: "contact", label: dictionary.navigation.contact },
  ];

  useEffect(() => {
    if (copyrightYearRef.current) copyrightYearRef.current.textContent = String(new Date().getFullYear());
  }, []);

  function backToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <footer className="section-dark border-t border-border">
      <Container size="wide">
        <div className="grid gap-9 py-10 sm:py-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:py-14">
          <div>
            <a href={pathname === "/" ? "#home" : "/#home"} className="inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary font-mono text-sm font-semibold text-primary-foreground">F.</span>
              <span className="font-semibold tracking-tight">{profile.displayName}<span className="text-primary">.</span></span>
            </a>
            <p className="mt-4 text-sm font-medium">{copy.role}</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{copy.description}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a href={`mailto:${profile.contacts.email}`} className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Mail size={15} aria-hidden="true" />{dictionary.contact.email}</a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="flex size-5 items-center justify-center rounded bg-white p-0.5"><Image src="/icons/skills/github.svg" alt="" width={16} height={16} aria-hidden="true" /></span>GitHub</a>
              <a href={profile.contacts.whatsapp.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="flex size-5 items-center justify-center rounded bg-white p-0.5"><Image src="/icons/skills/whatsapp.svg" alt="" width={16} height={16} aria-hidden="true" /></span>WhatsApp</a>
            </div>
          </div>

          <nav aria-label={copy.quickLinks} className="lg:justify-self-end">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{copy.quickLinks}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
              {links.map((link) => <li key={link.id}><a href={pathname === "/" ? `#${link.id}` : `/#${link.id}`} className="inline-flex min-h-10 items-center rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a></li>)}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-border py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© <span ref={copyrightYearRef} /> {copy.copyright}</p>
          <IconButton label={copy.backToTop} onClick={backToTop}>
            <ArrowUp size={17} aria-hidden="true" />
          </IconButton>
        </div>
      </Container>
    </footer>
  );
}
