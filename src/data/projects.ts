import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    id: "cooperative-platform",
    slug: "cooperative",
    shortName: "Coopérative",
    title: {
      fr: "Plateforme web et mobile de réservation de taxi-brousse et de gestion des coopératives au sein d'une gare routière.",
      en: "Web and mobile platform for bush taxi bookings and cooperative management at a bus station.",
    },
    description: {
      fr: "Une plateforme centralisée pour rechercher des voyages, réserver des places et coordonner les opérations des coopératives de transport.",
      en: "A centralized platform to find trips, reserve seats, and coordinate transport cooperative operations.",
    },
    year: 2026,
    projectType: { fr: "Projet individuel de fin d'études", en: "Individual final-year project" },
    institution: "IT University",
    hostOrganization: "TEKO Consulting",
    status: { fr: "Terminé et soutenu · environnement de démonstration", en: "Completed and defended · demonstration environment" },
    categories: ["full-stack", "web", "mobile"],
    featuredTechnologies: ["FastAPI", "Vue.js 3", "Flutter", "PostgreSQL 16", "Docker Compose"],
    cover: {
      src: "/images/projects/cooperative/frontoffice/home.png",
      width: 1915,
      height: 925,
      category: "frontoffice",
      source: "Capture de l’application web",
      alt: {
        fr: "Page d’accueil du frontoffice avec recherche de voyage ; les trajets visibles sont des données de démonstration.",
        en: "Front office home page with trip search; the displayed trips are demonstration data.",
      },
    },
    context: {
      fr: "La gestion d'une gare routière mobilise plusieurs acteurs : voyageurs, agents de gare, responsables, coopératives et administrateurs. La plateforme rassemble les outils de réservation et de gestion opérationnelle dans un même projet web et mobile.",
      en: "Managing a bus station involves several stakeholders: passengers, station agents, managers, cooperatives, and administrators. This web and mobile project brings booking and operational management together.",
    },
    problem: {
      fr: "Lorsque les informations sont dispersées, coordonner les départs, les réservations, les places disponibles, les paiements et les embarquements devient difficile. Le projet répond à ce besoin par une plateforme centralisée pour réserver des voyages en taxi-brousse et gérer les opérations des coopératives.",
      en: "When information is scattered, coordinating departures, bookings, available seats, payments, and boarding becomes difficult. The project addresses this with a centralized platform for bush taxi reservations and cooperative operations.",
    },
    analysisMethod: {
      fr: "L'analyse des besoins s'appuie sur une démarche documentaire ; aucune enquête directe en gare n'a été menée.",
      en: "The needs analysis followed a documentary research approach; no direct survey was conducted at a bus station.",
    },
    objectives: [
      { fr: "Digitaliser les réservations de taxi-brousse.", en: "Digitize bush taxi bookings." },
      { fr: "Centraliser les informations et les opérations.", en: "Centralize information and operations." },
      { fr: "Faciliter la recherche de voyages et la sélection des places.", en: "Make trip search and seat selection easier." },
      { fr: "Fiabiliser les réservations et le contrôle des billets.", en: "Improve booking consistency and ticket verification." },
      { fr: "Faciliter la gestion administrative et financière.", en: "Support administrative and financial management." },
      { fr: "Proposer une expérience cohérente sur le web et le mobile.", en: "Provide a consistent experience across web and mobile." },
    ],
    featureGroups: [
      { id: "frontoffice", features: [
        { fr: "Recherche de voyages et consultation des départs disponibles.", en: "Trip search and available departure listings." },
        { fr: "Filtrage par destination, date et coopérative.", en: "Filtering by destination, date, and cooperative." },
        { fr: "Sélection des places et réservation avec ou sans compte.", en: "Seat selection and booking with or without an account." },
        { fr: "Suivi des réservations, billets électroniques et parcours de paiement.", en: "Booking tracking, electronic tickets, and payment flow." },
      ] },
      { id: "backoffice", features: [
        { fr: "Tableau de bord et gestion des utilisateurs, rôles et permissions.", en: "Dashboard and user, role, and permission management." },
        { fr: "Gestion des gares, coopératives, véhicules et chauffeurs.", en: "Management of stations, cooperatives, vehicles, and drivers." },
        { fr: "Gestion des itinéraires et tarifs, planification des départs et réservations.", en: "Route and fare management, departure planning, and bookings." },
        { fr: "Vente au guichet, paiements et gestion des caisses.", en: "Counter sales, payments, and cash register management." },
        { fr: "Contrôle des billets par QR Code et suivi des embarquements.", en: "QR code ticket verification and boarding tracking." },
        { fr: "Rapports, statistiques et notifications.", en: "Reports, statistics, and notifications." },
      ] },
      { id: "mobile", features: [
        { fr: "Authentification et recherche de voyages.", en: "Authentication and trip search." },
        { fr: "Consultation des départs, sélection des places et réservation.", en: "Departure listings, seat selection, and booking." },
        { fr: "Consultation des billets et historique des réservations.", en: "Ticket viewing and booking history." },
        { fr: "Parcours dédié aux passagers.", en: "A passenger-focused flow." },
      ] },
    ],
    architecture: {
      clients: [
        { id: "frontoffice", title: { fr: "Frontoffice web", en: "Web front office" }, technology: "Vue.js 3 · TypeScript" },
        { id: "backoffice", title: { fr: "Backoffice web", en: "Web back office" }, technology: "Vue.js 3 · TypeScript" },
        { id: "mobile", title: { fr: "Application mobile", en: "Mobile application" }, technology: "Flutter · Dart" },
      ],
      backendTitle: { fr: "API REST centralisée", en: "Centralized REST API" },
      backendDescription: {
        fr: "FastAPI regroupe les règles métier, la validation côté serveur et les autorisations des différents clients.",
        en: "FastAPI centralizes business rules, server-side validation, and authorization for each client.",
      },
      services: [
        { id: "database", title: { fr: "Base de données", en: "Database" }, technology: "PostgreSQL 16" },
        { id: "payment", title: { fr: "Paiement sandbox", en: "Sandbox payment" }, technology: "Service de paiement sandbox" },
        { id: "smtp", title: { fr: "Courriel", en: "Email" }, technology: "Service SMTP configurable" },
      ],
    },
    technologyGroups: [
      { id: "backend", technologies: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "Alembic", "API REST", "OpenAPI"] },
      { id: "frontend", technologies: ["Vue.js 3", "TypeScript", "Vite", "Pinia"] },
      { id: "mobile", technologies: ["Flutter", "Dart", "Riverpod", "Dio"] },
      { id: "database", technologies: ["PostgreSQL 16"] },
      { id: "security", technologies: ["JWT", "RBAC", "Validation côté serveur"] },
      { id: "environment", technologies: ["Docker Compose", "Git", "GitHub", "Render", "Vercel", "Neon"] },
      { id: "tests", technologies: ["pytest", "Playwright", "Tests de widgets Flutter"] },
    ],
    challenges: [
      { id: "concurrent-bookings", problem: { fr: "Empêcher deux utilisateurs de réserver simultanément la même place.", en: "Prevent two users from booking the same seat at the same time." }, solution: { fr: "Utilisation de transactions PostgreSQL, de verrous FOR UPDATE et de contraintes de cohérence.", en: "Use PostgreSQL transactions, FOR UPDATE locks, and consistency constraints." } },
      { id: "permissions", problem: { fr: "Limiter les opérations accessibles selon les responsabilités de chaque utilisateur.", en: "Limit available operations according to each user's responsibilities." }, solution: { fr: "Contrôle RBAC et vérification des périmètres d'accès côté backend.", en: "RBAC checks and backend validation of access scopes." } },
      { id: "shared-business-logic", problem: { fr: "Maintenir une logique métier commune entre frontoffice, backoffice et application mobile.", en: "Maintain shared business logic across the front office, back office, and mobile app." }, solution: { fr: "API REST centralisée et validation des opérations côté serveur.", en: "A centralized REST API with server-side operation validation." } },
      { id: "external-payments", problem: { fr: "Gérer les interruptions et les confirmations tardives de paiement.", en: "Handle interruptions and delayed payment confirmations." }, solution: { fr: "Références de paiement stables, vérification des webhooks, traçabilité et mécanismes de reprise.", en: "Stable payment references, webhook verification, traceability, and recovery mechanisms." } },
    ],
    contribution: [
      { fr: "J'ai analysé les besoins et conçu la solution.", en: "I analyzed the needs and designed the solution." },
      { fr: "J'ai modélisé la base de données et développé l'API REST.", en: "I modeled the database and developed the REST API." },
      { fr: "J'ai développé le frontoffice, le backoffice et l'application mobile.", en: "I developed the front office, back office, and mobile application." },
      { fr: "J'ai intégré les mécanismes d'authentification et de sécurité.", en: "I integrated authentication and security mechanisms." },
      { fr: "J'ai conteneurisé le projet, écrit les tests et préparé son déploiement de démonstration.", en: "I containerized the project, wrote tests, and prepared its demo deployment." },
    ],
    limitations: [
      { fr: "Le paiement en ligne est testé dans un environnement sandbox ; aucun paiement réel n'est effectué.", en: "Online payment is tested in a sandbox environment; no real payments are processed." },
      { fr: "Le projet a été présenté et testé dans un environnement de démonstration.", en: "The project was presented and tested in a demonstration environment." },
      { fr: "La plateforme n'est pas exploitée en production.", en: "The platform is not operated in production." },
      { fr: "L'analyse des besoins repose sur une démarche documentaire, sans enquête directe en gare.", en: "The needs analysis is based on documentary research, without a direct station survey." },
    ],
    gallery: [
      { src: "/images/projects/cooperative/frontoffice/home.png", width: 1915, height: 925, category: "frontoffice", source: "Capture de l’application web", alt: { fr: "Page d’accueil du frontoffice avec recherche de voyage ; les trajets visibles sont des données de démonstration.", en: "Front office home page with trip search; the displayed trips are demonstration data." }, caption: { fr: "Accueil et recherche de voyage", en: "Home and trip search" } },
      { src: "/images/projects/cooperative/frontoffice/search-results.png", width: 1895, height: 917, category: "frontoffice", source: "Capture de l’application web", alt: { fr: "Résultats de recherche de départs avec filtres et informations de trajet de démonstration.", en: "Departure search results with filters and demonstration trip details." }, caption: { fr: "Résultats de recherche", en: "Search results" } },
      { src: "/images/projects/cooperative/frontoffice/reservation-seats.png", width: 1897, height: 932, category: "frontoffice", source: "Capture de l’application web", alt: { fr: "Étape de réservation présentant la sélection des places et le récapitulatif du voyage ; données de démonstration.", en: "Booking step showing seat selection and the trip summary; demonstration data." }, caption: { fr: "Sélection des places", en: "Seat selection" } },
      { src: "/images/projects/cooperative/backoffice/planning.png", width: 1907, height: 922, category: "backoffice", source: "Capture de l’application web", alt: { fr: "Planning des départs du backoffice avec vue par semaine et données opérationnelles de démonstration.", en: "Back office departure planner with weekly view and demonstration operational data." }, caption: { fr: "Planning opérationnel", en: "Operational planning" } },
      { src: "/images/projects/cooperative/backoffice/stations.png", width: 1902, height: 922, category: "backoffice", source: "Capture de l’application web", alt: { fr: "Gestion des gares routières, avec liste des gares et leurs informations de démonstration.", en: "Bus station management with a list of stations and demonstration details." }, caption: { fr: "Gestion des gares", en: "Station management" } },
      { src: "/images/projects/cooperative/backoffice/roles-permissions.png", width: 1895, height: 912, category: "backoffice", source: "Capture de l’application web", alt: { fr: "Administration des rôles et permissions du backoffice ; les rôles affichés sont des données de démonstration.", en: "Back office role and permission administration; the displayed roles are demonstration data." }, caption: { fr: "Rôles et permissions", en: "Roles and permissions" } },
      { src: "/images/projects/cooperative/mobile/home.jpeg", width: 540, height: 1113, category: "mobile", source: "Capture de l’application mobile", alt: { fr: "Écran d’accueil de l’application mobile Coopérative ; les informations de compte affichées sont des données de démonstration.", en: "Coopérative mobile app home screen; the account details shown are demonstration data." }, caption: { fr: "Accueil de l’application", en: "App home" } },
      { src: "/images/projects/cooperative/mobile/login.jpeg", width: 540, height: 1113, category: "mobile", source: "Capture de l’application mobile", alt: { fr: "Écran de connexion de l’application mobile Coopérative.", en: "Coopérative mobile app sign-in screen." }, caption: { fr: "Connexion", en: "Sign in" } },
      { src: "/images/projects/cooperative/mobile/booking-confirmation.jpeg", width: 540, height: 1113, category: "mobile", source: "Capture de l’application mobile", alt: { fr: "Étape de confirmation d’une réservation de démonstration dans l’application mobile ; les données de voyage et de passager sont fictives.", en: "Demo booking confirmation step in the mobile app; trip and passenger details are fictional." }, caption: { fr: "Confirmation de réservation", en: "Booking confirmation" } },
    ],
    links: { github: "https://github.com/fitahiana33/cooperative", youtube: "https://youtu.be/skBde3qBPVo", youtubeId: "skBde3qBPVo" },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
