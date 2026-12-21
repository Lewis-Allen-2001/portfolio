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
  /** `id` of an entry in `examples`; the card then links down to it. */
  example?: string;
  /** An #anchor further down the Hire me page to link to, with its link text. */
  more?: { href: string; label: string };
}

/** One kind of automation job, listed under "What I can automate" on the Hire me page. */
export interface AutomationService {
  name: string;
  blurb: string;
  /** A few real-world jobs of this kind, so clients can recognise their own problem. */
  examples: string[];
  /** `id` of an entry in `examples` that shows this kind of work. */
  example?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export type ProjectStatus = "Live" | "Ready to use" | "In development";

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
  width: number;
  height: number;
  /** Optional label shown under the picture, e.g. "Before". */
  caption?: string;
}

export interface Example {
  /** Used for the #link from the service card. */
  id: string;
  title: string;
  package: string;
  summary: string;
  features: string[];
  /** Live demo, if there is one; otherwise the pictures link to the code. */
  live?: string;
  code: string;
  images: Picture[];
  note: string;
  /** Wide, short pictures (like spreadsheets): show them across the full page width instead of beside the text. */
  wide?: boolean;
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
    name: "Automation",
    price: "From £100",
    time: "2–4 days",
    blurb:
      "A tool that takes a repetitive data job off your hands: collecting data from websites, cleaning and sorting spreadsheets, building reports and more.",
    more: { href: "#automation", label: "See what I can automate" },
  },
  {
    name: "Small website or web app",
    price: "From £150",
    time: "1–2 weeks",
    blurb: "Up to five pages or one simple tool, mobile-friendly and deployed for you.",
    example: "proof-cafe",
  },
];

// The kinds of automation work I offer, all priced as an Automation job.
export const automationServices: AutomationService[] = [
  {
    name: "Data scraping",
    blurb:
      "Collect information from websites into a spreadsheet you can use, once or on a regular schedule, instead of copying and pasting by hand.",
    examples: [
      "Competitors' prices and stock, checked every week",
      "Product listings, reviews or public directories gathered into one sheet",
      "New jobs, properties or tenders matching your criteria",
    ],
  },
  {
    name: "Data clean-up and sorting",
    blurb:
      "Turn messy exports into tidy, consistent data: fixed formats, duplicates removed and rows sorted the way you need them.",
    examples: [
      "Customer lists and mailing lists from tills and booking systems",
      "Names, emails, phone numbers, postcodes, dates and £ amounts fixed",
      "Anything that can't be fixed safely flagged for you to check",
    ],
    example: "spreadsheet-tidy",
  },
  {
    name: "Spreadsheet and report automation",
    blurb: "Spreadsheets that fill themselves in. Reports that used to take an afternoon are ready in seconds.",
    examples: [
      "Weekly or monthly sales and bookings reports, with totals and charts",
      "Several spreadsheets merged into one, with the numbers matched up",
      "Invoices, quotes or summaries filled in from your data",
    ],
  },
  {
    name: "Data conversion and transfer",
    blurb: "Move data between the formats and systems you use, without retyping it.",
    examples: [
      "CSV, Excel and JSON converted and mapped to the right columns",
      "Exports from one system reshaped to import into another",
      "Data pulled from online services through their APIs",
    ],
  },
  {
    name: "File and admin tasks",
    blurb: "Small scripts for the repetitive computer jobs that eat into your week.",
    examples: [
      "Hundreds of files renamed, sorted into folders or converted",
      "Personalised letters, emails or certificates made from a list",
      "Regular backups and tidy-ups that run on their own",
    ],
  },
];

// Finished examples shown on the Hire me page, so clients can see (and try) what they'd get.
export const examples: Example[] = [
  {
    id: "proof-cafe",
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
      { src: asset("/projects/proof-cafe-hero.jpg"), alt: "Proof café website home page: headline, Book a table button and an illustrated poster of bread and coffee", width: 1440, height: 900 },
      { src: asset("/projects/proof-cafe-book.jpg"), alt: "Proof café booking form with a row of days, available times and access needs options", width: 1440, height: 900 },
    ],
    note: "Proof is a fictional café made for this demo. Your site would use your own name, menu and photos.",
  },
  {
    id: "spreadsheet-tidy",
    title: "Spreadsheet tidy",
    package: "Automation: data clean-up and sorting",
    summary:
      "A tool that cleans up messy spreadsheet exports in one go: the kind of customer lists, order histories and mailing lists that come out of tills and booking systems. Drop in the file and get back a clean, sorted Excel workbook.",
    features: [
      "Fixes names, emails, UK phone numbers, postcodes, dates and £ amounts",
      "Removes duplicate customers, keeping the most complete record",
      "Sorts the rows however you need them",
      "Never guesses: anything it can't fix safely is highlighted for you to check",
      "Lists every change it made, so nothing happens behind your back",
      "Runs in the browser with nothing to install, and files never leave the computer",
      "Tested automatically on Windows and Linux",
    ],
    live: "https://lewis-allen-2001.github.io/spreadsheet-tidy/",
    code: "https://github.com/Lewis-Allen-2001/spreadsheet-tidy",
    images: [
      { src: asset("/projects/spreadsheet-tidy-before.png"), alt: "A messy customer spreadsheet: mixed capitals, phone numbers and dates in different formats, blank rows and duplicates", width: 2172, height: 501, caption: "Before: a messy customer export" },
      { src: asset("/projects/spreadsheet-tidy-after.png"), alt: "The same customers tidied and sorted by surname, with consistent formats and problem cells highlighted in yellow", width: 2268, height: 417, caption: "After: tidy, sorted and de-duplicated, with problems highlighted" },
    ],
    note: "Try it with the sample file or one of your own. Sample data is fictional, and your tool would be built around your own spreadsheets.",
    wide: true,
  },
];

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
    slug: "spreadsheet-tidy",
    title: "Spreadsheet tidy",
    tagline: "Cleans, de-duplicates and sorts messy spreadsheets",
    status: "Live",
    tech: ["Python", "pandas", "TypeScript", "Pyodide", "pytest", "GitHub Actions"],
    description:
      "A tool for small businesses that runs in the browser or from the command line: fixes names, emails, UK phone numbers, postcodes, dates and money in CSV or Excel exports, removes duplicates and sorts the rows. Writes a formatted workbook with every change listed, and flags anything it can't safely fix. In the browser, the Python runs on the visitor's own computer, so nothing is uploaded.",
    image: asset("/projects/spreadsheet-tidy-card.jpg"),
    live: "https://lewis-allen-2001.github.io/spreadsheet-tidy/",
    code: "https://github.com/Lewis-Allen-2001/spreadsheet-tidy",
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
