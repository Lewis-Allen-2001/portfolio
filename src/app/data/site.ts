// Everything that changes often lives here: links, services and projects.

// ---- Types: what each kind of entry must have ----
export interface Links {
  github: string;
  linkedin: string;
  /** Upwork profile URL; when set, the Hire me buttons use it. */
  upwork: string;
  /** Optional enquiries address, shown on the Hire me page when set. */
  email: string;
}

export interface Service {
  name: string;
  price: string;
  time: string;
  blurb: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export type ProjectStatus = "Live" | "In development";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  tech: string[];
  description: string;
  image: string;
  /** Optional "before" picture, shown beside `image` on the home page. */
  imageBefore?: string;
  live?: string;
  code?: string;
  featured?: boolean;
}

export interface Picture {
  src: string;
  alt: string;
}

export interface ExampleSite {
  title: string;
  package: string;
  summary: string;
  features: string[];
  live: string;
  code: string;
  images: Picture[];
}

// Pictures in public/ need the site's base path in front when it is hosted in a sub-folder (GitHub Pages).
export const asset = (path: string): string => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

export const links: Links = {
  github: "https://github.com/Lewis-Allen-2001",
  linkedin: "https://www.linkedin.com/in/lewis-allen-277321324/",
  // Paste your Upwork profile link here once it's public; the "Hire me" buttons use it when it's set.
  upwork: "",
  // Optional: an email address for enquiries (shown on the Hire me page when set).
  email: "",
};

export const services: Service[] = [
  {
    name: "Quick fix",
    price: "From £25",
    time: "1–2 days",
    blurb: "One bug fixed or one small change to your site, script or app.",
  },
  {
    name: "Automation script",
    price: "From £100",
    time: "2–4 days",
    blurb:
      "A Python or JavaScript tool that does a repetitive job for you: tidying spreadsheets, renaming files, pulling data together.",
  },
  {
    name: "Small website or web app",
    price: "From £150",
    time: "1–2 weeks",
    blurb: "Up to five pages or one simple tool, mobile-friendly and deployed for you.",
  },
];

// A finished example shown on the Hire me page, so clients can see (and try) what they'd get.
export const exampleSite: ExampleSite = {
  title: "Proof bakery and café",
  package: "Small website or web app",
  summary:
    "A website for a fictional local café: what they're about, their full menu, opening hours, access information and a booking form that takes table reservations online. Built so a small business could hand it to customers on day one.",
  features: [
    "Online table booking: pick a day, a free time and party size, with clear error messages",
    "Menu with prices and dietary labels, easy to update",
    "Opening hours that show \"Open now\" from the visitor's clock",
    "Access information and access needs on the booking form",
    "Accessible to WCAG 2.2 AA: keyboard, screen readers, zoom, dark mode",
    "Fast, mobile-friendly and free to host",
  ],
  live: "https://lewis-allen-2001.github.io/Demo-Website/",
  code: "https://github.com/Lewis-Allen-2001/Demo-Website",
  images: [
    { src: asset("/projects/proof-cafe-hero.jpg"), alt: "Proof café website home page: headline, Book a table button and an illustrated poster of bread and coffee" },
    { src: asset("/projects/proof-cafe-book.jpg"), alt: "Proof café booking form with a row of days, available times and access needs options" },
  ],
};

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["C / C++", "Python", "JavaScript", "TypeScript", "SQL", "HTML & CSS"] },
  { group: "Web", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "PostgreSQL"] },
  { group: "Low-level & games", items: ["Static recompilation", "Reverse engineering", "DirectX 12", "Godot", "GSC scripting"] },
  { group: "Tools", items: ["Git", "CMake", "Visual Studio", "Vercel", "PowerShell"] },
];

export const projects: Project[] = [
  {
    slug: "saints-row",
    title: "Saints Row PC port",
    tagline: "Xbox 360 game recompiled to run natively on Windows",
    status: "In development",
    tech: ["C++", "Reverse engineering", "DirectX 12", "CMake", "PowerShell"],
    description:
      "A native Windows version of Saints Row (2006, Xbox 360). The game's PowerPC code is statically recompiled to x64, then patched with my own graphics fixes, keyboard and mouse controls, resolution up to 4K, ultrawide support and an in-game options menu. I profile and fix stutters, crashes and rendering bugs, and ship test builds with one-click bug reporting.",
    image: asset("/projects/saintsrow-after.jpg"),
    imageBefore: asset("/projects/saintsrow-before.jpg"),
    code: "https://github.com/Lewis-Allen-2001/Saints-Row-Recomp",
    featured: true,
  },
  {
    slug: "proof-cafe",
    title: "Proof café website",
    tagline: "Demo site for a local café, with online booking",
    status: "Live",
    tech: ["Next.js 16", "TypeScript", "React", "Accessibility (WCAG 2.2)"],
    description:
      "A complete small-business website: menu, opening hours, access information and a table booking form with live availability and validation. Built as an example of what I make for clients.",
    image: asset("/projects/proof-cafe-hero.jpg"),
    live: "https://lewis-allen-2001.github.io/Demo-Website/",
    code: "https://github.com/Lewis-Allen-2001/Demo-Website",
  },
  {
    slug: "bo3-map-picker",
    title: "Black Ops 3 Zombies map picker",
    tagline: "Roulette-style random map picker",
    status: "Live",
    tech: ["Next.js", "React", "npm packages"],
    description:
      "Can't decide what to play? Spin the wheel. A Next.js app that picks a Black Ops 3 Zombies map at random with a roulette animation.",
    image: asset("/bo3rmp.png"),
    live: "https://bo3-zombies-map-picker-lewis-projects-4c4bcd87.vercel.app/",
    code: "https://github.com/Lewis-Allen-2001/bo3-zombies-map-picker",
  },
  {
    slug: "diverse-destinations",
    title: "Diverse Destinations",
    tagline: "Accessible travel reviews",
    status: "In development",
    tech: ["Next.js", "Clerk auth", "Tailwind CSS"],
    description:
      "A travel review site for neurodivergent and disabled travellers, rating places on accessibility: step-free access, quiet spaces, sensory-friendly facilities and easy public transport.",
    image: asset("/ddsc.png"),
    code: "https://github.com/Lewis-Allen-2001/Diverse-Destinations",
  },
  {
    slug: "task-tracker",
    title: "Task Tracker",
    tagline: "To-do lists with timers",
    status: "Live",
    tech: ["JavaScript", "localStorage"],
    description:
      "Task lists with countdown timers, subtasks and start/stop controls. Everything is saved in the browser, so your lists are still there next time.",
    image: asset("/TT.PNG"),
    live: "https://lewis-allen-2001.github.io/Task-Tracker/",
    code: "https://github.com/Lewis-Allen-2001/Task-Tracker",
  },
  {
    slug: "nexus-decks",
    title: "Nexus Decks",
    tagline: "Trading card game hub",
    status: "Live",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "News and deck-building links for Magic: The Gathering and Yu-Gi-Oh! players in one place. My first full site, later rebuilt in Next.js.",
    image: asset("/ND.PNG"),
    live: "https://lewis-allen-2001.github.io/NexusDecks/",
    code: "https://github.com/Lewis-Allen-2001/NexusDecks",
  },
];
