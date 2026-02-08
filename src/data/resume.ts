export interface ContactLink {
  label: string;
  href: string;
  display: string;
}

export interface ExperienceEntry {
  title: string;
  company: string;
  companyUrl?: string;
  dateRange: string;
  location?: string;
  bullets: string[];
}

export interface ResumeData {
  name: string;
  titleLine: string;
  bio: string;
  contacts: ContactLink[];
  experience: ExperienceEntry[];
}

export interface AboutData {
  paragraphs: string[];
}

export const resumeData: ResumeData = {
  name: "Andrey Druzhaev",
  titleLine: "Software Engineer",
  bio: "I build and scale web products from the ground up — from early architecture decisions to production-ready interfaces used by real users.",
  contacts: [
    {
      label: "andrewdruzhaev@gmail.com",
      href: "mailto:andrewdruzhaev@gmail.com",
      display: "andrewdruzhaev@gmail.com",
    },
    {
      label: "GitHub",
      href: "https://github.com/adruzhaev",
      display: "GitHub",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/druzhaev/",
      display: "LinkedIn",
    },
  ],
  experience: [
    {
      title: "Frontend / Product Engineer",
      company: "TON Dating",
      dateRange: "October 2023 – Present",
      bullets: [
        "Joined an early-stage startup and launched the first version of the product as a Telegram Mini App",
        "Acted as the first engineer, owning frontend architecture, UI structure, and core user flows",
        "Built the web application from scratch using Next.js and GraphQL (Apollo)",
        "Designed a monorepo structure with shared UI Kit and i18n packages used across multiple applications",
        "Collaborated closely with backend and product on UX, data flows, and technical decisions",
        "Improved Docker build performance and significantly reduced image size",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Connect-ED",
      dateRange: "July 2023 – October 2023",
      bullets: [
        "Built a web platform to automate application processes for educational institutions",
        "Owned the full development lifecycle, implementing both frontend and backend using Next.js 13",
        "Designed role-based workflows for administrators, applicants, and cost estimators",
        "Focused on building clear, reliable flows for non-technical users",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Leafs",
      dateRange: "May 2023 – July 2023",
      bullets: [
        "Rebuilt the frontend of a financial analytics platform focused on ESG and sustainability metrics",
        "Implemented a new design system across multiple pages with charts and complex data visualizations",
        "Built all UI components from scratch without relying on external UI libraries",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Epam Systems",
      dateRange: "December 2022 – April 2023",
      bullets: [
        "Worked on UI improvements and feature extensions for a large-scale beauty platform (Estée Lauder)",
        "Implemented complex image interactions using Canvas API (dragging, zooming, resizing)",
        "Contributed to WebGL-based features for advanced image rendering",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Epam Systems",
      dateRange: "December 2021 – December 2022",
      bullets: [
        "Led migration from JavaScript to TypeScript, improving type safety and long-term maintainability",
        "Replaced external UI libraries with a custom component system",
        "Designed and implemented reusable form logic with validation",
        "Refactored API structure into smaller, well-defined modules",
        "Improved client-side data fetching by introducing SWR",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Ottofeller",
      dateRange: "March 2021 – January 2022",
      bullets: [
        "Designed frontend architecture and implemented custom UI components for a fintech startup (Parker Financial)",
        "Developed backend APIs using PostgreSQL and GraphQL (Hasura)",
        "Collaborated closely with product and business stakeholders",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Orion Innovation",
      dateRange: "May 2020 – February 2021",
      bullets: [
        "Owned frontend architecture of a video player and moderation interface for a media management module",
        "Implemented search, filtering, deletion, and reporting features to support operational workflows",
      ],
    },
  ],
};

export const aboutData: AboutData = {
  paragraphs: [
    "I build and scale web products from the ground up — from early architecture decisions to production-ready interfaces used by real users.",
    "Over the last 5+ years, I’ve worked primarily in startups and early-stage teams, where I launched products from scratch, designed frontend architecture, and collaborated closely with backend, and design",
    "I’m comfortable operating in ambiguity: defining user flows, breaking designs into reusable systems, and making pragmatic technical decisions that support long-term growth.",
    "I value clean architecture, thoughtful UI, and teams where engineers take responsibility for what they ship — not just write code.",
  ],
};
