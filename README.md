# Portfolio Full Stack

Portfolio Next.js App Router, TypeScript strict et Tailwind CSS v4.

## Commandes

```bash
npm ci
npm run dev
npm run typecheck
npm run lint
npm run build
npm start
```

`typecheck` génère les types de routes avant de vérifier TypeScript, même sur un clone neuf. Le build utilise les polices Geist de `next/font/google` et nécessite un accès réseau pour leur téléchargement initial.

## Organisation

```text
public/
  images/{profile,projects}/
  documents/
  icons/
src/
  app/
    projects/[slug]/page.tsx
    favicon.ico
    globals.css
    layout.tsx
    page.tsx
  components/
    layout/navbar.tsx
    sections/{hero,about,skills,projects}.tsx
    ui/ (design system)
    projects/{project-card,project-architecture,project-video,project-gallery,project-details}.tsx
    providers/theme-provider.tsx
  data/{profile,about,skills,projects}.ts
  hooks/
  lib/i18n.ts
  types/{profile,about,skills,project}.ts
  config/i18n.ts
  locales/
    fr/common.json
    en/common.json
.github/workflows/
```

Les configurations restent à la racine. L’alias `@/` cible `src/`. Les dossiers réservés sont suivis par Git avec des `.gitkeep`.

## Conventions

- `app/` contient les routes, layouts et styles globaux. Les composants sont serveur par défaut ; ajouter `"use client"` uniquement pour les interactions et API navigateur.
- `components/` rassemble les composants par responsabilité. Les pages restent des Server Components par défaut ; Navbar, Hero et les sections localisées utilisent des frontières client isolées pour l’interactivité et Motion.
- `data/` centralise le profil, les points clés À propos, les compétences et les études de cas projets. `types/` définit leurs contrats ; `lib/` fournit les fonctions partagées ; `config/` conserve les paramètres de l’application.
- `locales/fr/` et `locales/en/` contiennent les textes traduits. Le français est la langue initiale ; le choix FR/EN est conservé dans `localStorage` et met à jour l’attribut `lang` du document.
- `globals.css` définit les tokens sémantiques clair/sombre et leurs alias Tailwind v4 (`bg-background`, `text-muted-foreground`, `border-border`, états `success`, `error` et `warning`). Geist Sans et Geist Mono restent les polices de l’interface.
- `components/ui/` contient Button, Card (standard et Bento), Badge, Container, SectionHeading, ThemeToggle, Separator et IconButton. `lib/cn.ts` assemble les classes conditionnelles sans dépendance supplémentaire.
- `components/providers/theme-provider.tsx` persiste les thèmes clair, sombre et système. Un script Next.js `beforeInteractive` applique le thème avant l’hydratation ; le provider synchronise ensuite les changements de préférence système et entre onglets. Les composants Motion sont isolés dans `motion.tsx` et suivent `prefers-reduced-motion`.
- `/design-system` est une page de démonstration temporaire, marquée `noindex` et `nofollow`. La retirer avant le déploiement public.
- La page d’accueil comprend la Navbar et les sections Hero, À propos, Compétences et Projets. Experience, Contact et Footer restent à développer.
- `/projects/cooperative` présente l’étude de cas du projet de fin d’études ; les slugs inconnus renvoient une 404 localisée. Les informations sont centralisées dans `data/projects.ts`.
- La démonstration YouTube n’intègre le lecteur qu’après activation par le visiteur. Des captures réelles pourront être ajoutées dans `public/images/projects/cooperative/` ; aucune n’a été fournie pour l’instant.
- Les médias se placent dans `public/` et sont référencés par des URL absolues (`/images/...`). Les ressources du démarrage sont conservées.

Aucun backend, base de données, workflow CI ou dépendance supplémentaire n’est introduit.
