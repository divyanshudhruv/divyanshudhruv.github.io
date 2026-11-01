import type { Projects } from "@/components/projects-block";
/**
 * 
 *  title: string;
  description: string;
  imageUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  date: Date | string;
  invert:boolean;
 */

export const projectsData: Projects[] = [
  {
    title: "oev",
    description:
      "An 184M-parameter non-multilingual decision engine delivering calibrated distributions from one 22 ms forward pass while staying fully local and deterministic.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=oev&size=96",
    invert: false,
    date: new Date("2026-09-01"),
  },
  {
    title: "slate",
    description:
      "A lightweight window manager in rust that brings pinned, grouped and switchable tabs to any application.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=slate&size=96",
    invert: false,
    date: new Date("2026-10-01"),
  },
  {
    title: "openmem",
    description:
      "A local-first screen-to-memory system that lets you capture and organize your thoughts from your screen, webpages, bookmarks, and other sources.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=openmem&size=96",
    repoUrl: "https://github.com/basalt3/openmem",
    date: "Present",
  },
  {
    title: "weave",
    description:
      "A command-line interface tool that securely tunnels your local development server to the public internet using custom, memorable aliases for seamless collaboration and testing.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=weave&size=96",
    repoUrl: "https://github.com/divyanshudhruv/cummand",
    invert: false,
    date: "Present",
  },
  {
    title: "biodsa",
    description:
      "Plugin first approach to save your bookmarks, notes, and DSA.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=biodsa&size=96",
    repoUrl: "https://github.com/divyanshudhruv/cummand",
    date: "Present",
  },
  {
    title: "echoflow",
    description:
      "A standalone speech-to-text conversion application that accurately transcribes audio input into written text with support for multiple languages, real-time processing, and export capabilities.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=echoflow&size=96",
    repoUrl: "https://github.com/divyanshudhruv/echoflow",
    invert: false,
    date: "Present",
  },
  {
    title: "cummand",
    description:
      "A command-line interface tool that securely tunnels your local development server to the public internet using custom, memorable aliases for seamless collaboration and testing.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=cummand&size=96",
    repoUrl: "https://github.com/divyanshudhruv/cummand",
    invert: false,
    date: new Date("2026-03-15"),
  },
  {
    title: "silo",
    description:
      "A zero-infrastructure, local-first version manager featuring a streamlined CLI optimized for rapid iteration and seamless version switching across projects.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=silo&size=96",
    invert: false,
    date: new Date("2026-06-01"),
  },
  {
    title: "spojt",
    description:
      "The Atomic UI Registry for NextJS: a comprehensive collection of production-ready, reusable interface components designed to accelerate modern web development with React, TypeScript, and Tailwind CSS.",
    imageUrl: "https://api.dicebear.com/10.x/patchwork/png?seed=spojt&size=96",
    repoUrl: "https://github.com/basalt3/spojt",
    date: new Date("2026-04-01"),
  },
  {
    title: "hellolink",
    description:
      "An AI-powered, open-source alternative to Linktree that brings all your important links together in one beautiful, customizable place with intelligent recommendations for better audience engagement.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=hellolink&size=96",
    repoUrl: "https://github.com/divyanshudhruv/hellolink",
    date: new Date("2026-03-10"),
  },
  {
    title: "re-folio",
    description:
      "Transform your resume into a stunning, fully responsive portfolio website with this open-source tool that combines elegant design with effortless deployment and customization.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=re-folio&size=96",
    repoUrl: "https://github.com/divyanshudhruv/re-folio",
    date: new Date("2026-02-20"),
  },
  {
    title: "tailwind-doctor",
    description:
      "A diagnostic toolkit for Tailwind CSS projects that analyzes stylesheets, detects unused utility classes, and provides actionable optimization recommendations to reduce final bundle size.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=tailwind-doctor&size=96",
    repoUrl: "https://github.com/divyanshudhruv/tailwind-doctor",
    date: new Date("2026-03-26"),
  },
  {
    title: "peerpipe",
    description:
      "A peer-to-peer terminal-based file sharing application with a rich text user interface that enables direct, encrypted file transfers between machines without relying on intermediary servers or cloud storage.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=peerpipe&size=96",
    repoUrl: "https://github.com/divyanshudhruv/peerpipe",
    date: new Date("2026-03-21"),
  },

  {
    title: "keyshard",
    description:
      "An efficient, write-once-use-anywhere secrets injection tool that securely manages sensitive configuration values across all your applications and environments without exposing them in code.",
    imageUrl:
      "https://api.dicebear.com/10.x/patchwork/png?seed=keyshard&size=96",
    repoUrl: "https://github.com/divyanshudhruv/keyshard",
    date: new Date("2025-03-16"),
  },
];
