"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useLocale } from "@/components/providers/locale-provider";

const sections = [
  { id: "home", key: "home", available: true },
  { id: "about", key: "about", available: true },
  { id: "skills", key: "skills", available: true },
  { id: "projects", key: "projects", available: true },
  { id: "experience", key: "experience", available: true },
  { id: "contact", key: "contact", available: true },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, dictionary } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observedSections = sections
      .filter((section) => section.available)
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75] },
    );

    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const nav = (mobile = false) => (
    <nav aria-label={mobile ? dictionary.navigation.mobile : dictionary.navigation.main}>
      <ul className={mobile ? "flex flex-col gap-1" : "flex items-center gap-1"}>
        {sections.map((section) => {
          const label = dictionary.navigation[section.key];
          return (
            <li key={section.id}>
              {section.available ? (
                <a
                  href={pathname === "/" ? `#${section.id}` : `/#${section.id}`}
                  aria-current={pathname === "/" && activeSection === section.id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="relative block min-h-11 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-[current=location]:bg-primary/[0.06] aria-[current=location]:text-primary aria-[current=location]:after:scale-x-100"
                >
                  {label}
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title={dictionary.navigation.comingSoon}
                  className="block min-h-11 cursor-not-allowed rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground/55"
                >
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <Container size="wide">
        <div className="flex min-h-[68px] items-center justify-between gap-2 sm:min-h-[76px] sm:gap-4">
          <a
            href={pathname === "/" ? "#home" : "/#home"}
            onClick={() => setMenuOpen(false)}
            aria-label={`Fitahiana — ${dictionary.navigation.home}`}
            className="group inline-flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-foreground font-mono text-sm font-semibold text-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground">F.</span>
            <span className="hidden text-[15px] font-semibold tracking-[-0.02em] sm:inline">Fitahiana<span className="text-primary">.</span></span>
          </a>

          <div className="hidden lg:block">{nav()}</div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <ThemeToggle labels={dictionary.theme} />
            <label className="sr-only" htmlFor="portfolio-language">{dictionary.navigation.language}</label>
            <select
              id="portfolio-language"
              value={locale}
              onChange={(event) => setLocale(event.target.value === "en" ? "en" : "fr")}
              className="h-11 rounded-lg border border-border bg-surface px-2 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-2.5"
            >
              <option value="fr">FR</option>
              <option value="en">EN</option>
            </select>

            <div className="lg:hidden">
              <IconButton
                ref={menuButtonRef}
                label={menuOpen ? dictionary.navigation.closeMenu : dictionary.navigation.openMenu}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((open) => !open)}
                variant="ghost"
              >
                {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </IconButton>
            </div>
          </div>
        </div>

        <div id="mobile-navigation" data-open={menuOpen} aria-hidden={!menuOpen} inert={!menuOpen} className="invisible fixed inset-x-0 top-[68px] z-50 max-h-[calc(100svh-68px)] -translate-y-2 overflow-y-auto border-t border-border bg-background/98 px-4 py-5 opacity-0 shadow-xl backdrop-blur-2xl transition-[opacity,transform,visibility] duration-200 data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100 lg:hidden sm:top-[76px] sm:max-h-[calc(100svh-76px)]">
            {nav(true)}
        </div>
      </Container>
    </header>
  );
}
