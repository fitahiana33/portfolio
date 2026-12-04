"use client";

import Image from "next/image";
import { ArrowUp, BriefcaseBusiness, CodeXml, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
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
    { id: "home", label: dictionary.navigation.home },
    { id: "about", label: dictionary.navigation.about },
    { id: "skills", label: dictionary.navigation.skills },
    { id: "projects", label: dictionary.navigation.projects },
    { id: "experience", label: dictionary.navigation.experience },
    { id: "education", label: copy.education },
    { id: "contact", label: dictionary.navigation.contact },
  ];
  const contactLinks: { href: string; label: string; detail: string; icon: LucideIcon; external?: boolean; logo?: string }[] = [
    { href: `mailto:${profile.contacts.email}`, label: dictionary.contact.email, detail: profile.contacts.email, icon: Mail },
    { href: profile.contacts.phone.href, label: dictionary.contact.phone, detail: profile.contacts.phone.display, icon: Phone },
    { href: profile.contacts.whatsapp.href, label: dictionary.contact.whatsapp, detail: dictionary.contact.startConversation, icon: MessageCircle, external: true, logo: "/icons/skills/whatsapp.svg" },
    { href: profile.links.github, label: dictionary.contact.github, detail: profile.links.github, icon: CodeXml, external: true, logo: "/icons/skills/github.svg" },
    { href: profile.links.location, label: dictionary.contact.location, detail: profile.location, icon: MapPin, external: true },
    ...(profile.links.linkedin ? [{ href: profile.links.linkedin, label: dictionary.contact.linkedin, detail: profile.links.linkedin, icon: BriefcaseBusiness, external: true }] : []),
  ];

  useEffect(() => {
    if (copyrightYearRef.current) {
      copyrightYearRef.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  function backToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <footer className="section-dark border-t border-border">
      <Container size="wide">
        <div className="grid gap-10 py-12 sm:py-14 lg:grid-cols-[1fr_0.9fr_1.3fr] lg:gap-16 lg:py-16">
          <div>
            <a href={pathname === "/" ? "#home" : "/#home"} className="inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary font-mono text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20">F.</span>
              <span className="font-semibold tracking-tight">{profile.displayName}<span className="text-primary">.</span></span>
            </a>
            <p className="mt-4 text-sm font-medium">{copy.role}</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">{copy.description}</p>
          </div>

          <nav aria-label={copy.quickLinks}>
            <h2 className="text-sm font-semibold">{copy.quickLinks}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {links.map((link) => (
                <li key={link.id}>
                  <a href={pathname === "/" ? `#${link.id}` : `/#${link.id}`} className="inline-flex min-h-9 items-center rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold">{copy.networks}</h2>
            <ul className="mt-4 grid gap-x-4 gap-y-2 sm:grid-cols-2">
              {contactLinks.map(({ href, label, detail, icon: Icon, external, logo }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="group inline-flex min-h-10 min-w-0 items-center gap-2 rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {logo ? <span className="flex size-5 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/60"><Image src={logo} alt="" width={16} height={16} aria-hidden="true" /></span> : <Icon size={16} className="shrink-0 text-primary" aria-hidden="true" />}
                    <span className="min-w-0"><span className="block font-medium">{label}</span><span className="block truncate text-xs">{detail}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-4 border-t border-border py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© <span ref={copyrightYearRef} /> {copy.copyright}</p>
          <IconButton label={copy.backToTop} onClick={backToTop}>
            <ArrowUp size={17} aria-hidden="true" />
          </IconButton>
        </div>
      </Container>
    </footer>
  );
}
