// data/projects.ts
export type ProjectImage = {
  src: string;            // path under /public, e.g. "/images/mesh-view.png"
  alt: string;
  width: number;          // intrinsic pixel size (sips -g pixelWidth -g pixelHeight file.png)
  height: number;
  caption?: string;
};

export type CaseStudySection = {
  heading: string;
  body: string[];         // paragraphs; leave empty while drafting
  images?: ProjectImage[];
};

/**
 * Optional long-form content. Any project with a caseStudy gets the extended page layout.
 * While `draft` is true the extended content only renders in `npm run dev`;
 * production builds show the simple project page instead.
 */
export type CaseStudy = {
  draft?: boolean;
  role?: string;
  sections: CaseStudySection[];
};

export type Project = {
  slug: string;
  title: string;
  year?: number;
  summary?: string;
  madeAt?: string;
  builtWith?: string[];
  link?: string;          // external URL (live site or repo)
  featured?: boolean;     // shown on the home page
  featuredOrder?: number; // home page order (lower = first)
  images?: ProjectImage[]; // first image is the card thumbnail and page hero
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "kenii-catalog",
    title: "Kenii Catalog",
    year: 2026,
    summary:
      "Contributed to the development of Kenii Catalog, a self-hosted college catalog application that manages curriculum programs, credentials, and courses.",
    madeAt: "Springer Studios",
    builtWith: ["React", "TypeScript", "JavaScript", "SQLite", "PHP", "Node.js"],
    link: "https://kenii.app",
    featured: false,
    featuredOrder: 1,
  },
  {
    slug: "mesh",
    title: "Mesh",
    year: 2026,
    summary:
      "Created a Mac OS desktop app that gives Claude Code users visibility over their scattered AI coding sessions: auto-discovers every project, provides token usage & cost analytics, renders session transcripts, resumes claude sessions in live embedded terminals, and generates LLM-powered project analyses.",
    madeAt: "Springer Studios",
    builtWith: ["React", "TypeScript", "SQLite", "Electron", "Zustand"],
    link: "https://github.com/itsrichardhaar/Mesh",
    featured: true,
    featuredOrder: 1,
    images: [{ src: "/images/home.png", alt: "Mesh home dashboard with token usage trend and breakdowns by type, model, and project", width: 2880, height: 1800 }],
    caseStudy: {
      role: "Full-Stack Engineer",
      sections: [
        {
          heading: "Project discovery",
          body: [
            "Mesh has no project list of its own. It reads the session history Claude Code already writes to ~/.claude/projects/, where every directory you run claude in gets a folder of .jsonl session files.",
            "Each folder with at least one session becomes a project. Mesh resolves the real path from the newest session's working directory and sorts projects by last activity, so the sidebar always reflects where you've actually been working. Nothing is registered or synced: Claude Code's own files are the source of truth.",
          ],
          images: [{ src: "/images/heatmap.png", alt: "Mesh dashboard with a year-long usage heatmap and the project sidebar", width: 2880, height: 1800 }],
        },
        {
          heading: "Token usage & cost analytics",
          body: [
            "The home dashboard turns raw session logs into usage you can read at a glance: tokens or cost by day, week, or month, with totals for today, the last seven days, and the current month, filterable by project and time range.",
            "Usage breaks down by token type (input, output, cache read, cache write), by model, and by project, and a heatmap view shows which days were busiest. A plan-fee card prices usage at API rates and compares it to the subscription fee, and a recent-sessions table lists each session's tokens, notional cost, and duration with a link to jump straight into it.",
          ],
        },
        {
          heading: "Session transcripts & embedded terminals",
          body: [
            "Opening a project shows its file tree alongside every Claude Code session run there. Transcripts render as readable conversations, with tool calls like Bash commands shown inline under the assistant's reply.",
            "Resume in terminal reopens any past session in a live terminal embedded in the app, so you can pick up a conversation without hunting for its session ID. A read-only file editor sits in the same workspace for checking code while you read.",
          ],
          images: [{ src: "/images/workspace-transcript.png", alt: "Mesh project workspace showing the file tree, session list, and a rendered session transcript", width: 2880, height: 1800 }],
        },
        {
          heading: "Claude Code usage quota chip",
          body: [
            "A chip in the title bar shows how much of the Claude Code subscription quota has been used in the current 5-hour and weekly windows.",
            "Clicking it opens the detail view, pulled live from the subscription: percent used, percent left, and time until each window resets, so a limit is visible before you hit it.",
          ],
          images: [{ src: "/images/quota.png", alt: "Claude Code quota popover showing 5-hour and weekly usage windows with reset times", width: 660, height: 428 }],
        },
      ],
    },
  },
  { 
    slug: "martin-community-college", 
    title: "Martin Community College", 
    year: 2026, 
    summary:
      "Developed a full site redesign for Martin Community College.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://www.martincc.edu", 
    featured: false 
  },
  {
    slug: "jta-ai-tool",
    title: "JTA AI Tool",
    year: 2026,
    summary:
      "Contributed to the development of a custom Job Task Analysis AI chat tool for the EarthCntr. The tool helps NC Community College leaders identify the necessary knowledge, skills, and abilities to align curriculums with workforce needs.",
    madeAt: "Springer Studios",
    builtWith: ["JavaScript", "Python", "Azure Foundry", "REST API"],
    link: "https://earthcntr.org/jta-ai-tool",
    featured: true,
    featuredOrder: 2,
    images: [{ src: "/images/jta-tool.png", alt: "JTA AI Tool", width: 2626, height: 1742 }],
    caseStudy: {
      role: "Full-Stack Engineer",
      sections: [
        {
          heading: "The challenge",
          body: [
            "A Job Task Analysis documents the tasks, knowledge, skills, and abilities a job requires. Community colleges use them to keep technician programs aligned with what employers actually need, but building one usually means a facilitated workshop with faculty and industry experts.",
            "EARTh, a grant-funded center hosted by Central Carolina Community College, wanted a faster starting point: a tool that drafts a JTA in minutes so faculty and workforce staff arrive at their industry review with something to react to instead of a blank page.",
          ],
        },
        {
          heading: "How it works",
          body: [
            "The user enters an occupation or job title, and the assistant asks clarifying questions to narrow the role. It then generates tasks and KSAs that the user can refine in conversation, asking it to emphasize a skill area or revise a specific KSA by its number.",
            "When the role is defined, one click sends the full conversation to the API, which returns a structured JTA as an Excel file. The output is a draft meant for validation with industry partners and subject matter experts, and the tool says so up front.",
          ],
        },
        {
          heading: "What I built",
          body: [
            "I built the front end and ported it into a Drupal node template and library on the EARTh site. The chat client posts the conversation history to an Azure-hosted REST API and handles the Excel download, including filename parsing from the response headers and a fix for exports that failed when the download URL was revoked too early.",
            "Sessions are anonymous: a random ID and the chat history live in local storage and clear when the user leaves the page, with a native prompt guarding against an accidental close mid-conversation. I also added a Terms of Use gate that requires scrolling to the end before accepting, and a step-by-step feedback survey after each export that sends responses to Formspree.",
          ],
        },
      ],
    },
  },
  { 
    slug: "robert-high-development", 
    title: "Robert High Development", 
    year: 2026, 
    summary:
      "Developed a new marketing and portfolio site for Robert High Development.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://roberthighdevelopment.com", 
    featured: false 
  },
  {
    slug: "atmosled",
    title: "Atmos LED Website",
    year: 2025,
    summary: "Developed a brand-driven marketing website with an integrated Shopify e-commerce store, using React + TypeScript. Designed to showcase Atmos LED’s lighting products and drive sales through immersive visuals, smooth motion, and fast, scalable architecture.",
    madeAt: "Springer Studios",
    builtWith: ["React", "TypeScript", "JavaScript", "Shopify", "Framer"],
    link: "https://atmosled.co/",
    featured: true,
    featuredOrder: 3,
    images: [{ src: "/images/atmosled.png", alt: "Atmos LED", width: 1631, height: 880 }],
    caseStudy: {
      draft: true, // TODO: write section copy, then remove this line to publish
      role: "", // TODO
      sections: [
        { heading: "Brand & motion", body: [] }, // TODO
        { heading: "Shopify storefront integration", body: [] }, // TODO
        { heading: "Architecture", body: [] }, // TODO
      ],
    },
  },
  {
    slug: "three-d-model-configurator",
    title: "BuiltRite Model Configurator",
    year: 2025,
    summary: "Built with React + TypeScript, this application leverages three.js to render a 3D storage facility model. The application allows users to customize their own digital building and dynamically select textures that are mapped to different mesh layers.",
    madeAt: "Springer Studios",
    builtWith: ["React", "Three.js", "TypeScript", "JavaScript"],
    link: "https://built-rite-model-configurator-59t1.vercel.app",
    featured: false,
    featuredOrder: 4,
    images: [{ src: "/images/BuiltRite-Demo.png", alt: "BuiltRite Model", width: 1463, height: 765 }],
  },
  {
    slug: "builtrite-storage-systems-website",
    title: "BuiltRite Storage Systems Website",
    year: 2025,
    summary: "Developed a new marketing website for BuiltRite Storage Systems.",
    madeAt: "Springer Studios",
    builtWith: ["WordPress", "PHP", "JavaScript"],
    link: "https://builtritestoragesystems.com",
    featured: false,
  },
  {
    slug: "cvcc-website-redesign",
    title: "CVCC Website Redesign",
    year: 2025,
    summary:
      "Built a full site redesign for Catawba Valley Community College.",
    madeAt: "Springer Studios",
    builtWith: ["WordPress" ,"PHP", "JavaScript", "SQL"],
    link: "https://cvcc.edu/programs-of-study/",
    featured: false,
    images: [{ src: "/images/Programs-Filter.png", alt: "CVCC programs of study filter", width: 874, height: 667 }],
  },
  { 
    slug: "project-management-app-2025", 
    title: "Project Management App", 
    year: 2025, 
    summary:
      "A project and task management for our internal teams to utilize and test.",
    madeAt: "Springer Studios", 
    builtWith: ["TypeScript", "JavaScript", "React", "PostgreSQL"], 
    link: "https://main.dp9uus28slxd2.amplifyapp.com/", 
    featured: false 
  },
  { 
    slug: "carteret-community-college", 
    title: "Carteret Community College", 
    year: 2024, 
    summary:
      "Built and deployed a full site redesign for Carteret Community College.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://carteret.edu/", 
    featured: false 
  },
  { 
    slug: "vance-granville-community-college", 
    title: "Vance-Granville Community College", 
    year: 2024, 
    summary:
      "Built and deployed a full site redesign for Vance Granville Community College.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://www.vgcc.edu", 
    featured: false 
  },
  { 
    slug: "personal-website-v2-2024", 
    title: "Personal Website V2", 
    year: 2024, 
    summary:
      "Version two of my dev portfolio site.",
    madeAt: "", 
    builtWith: ["React", "JavaScript", "Styled Components"], 
    link: "https://www.richardhaar.com/", 
    featured: false 
  },
  { 
    slug: "cooks-mill-whiskey", 
    title: "Cooks Mill Whiskey", 
    year: 2024, 
    summary:
      "Collaborated in the site design of Cooks Mill Whiskey using Webflow CMS.",
    madeAt: "Springer Studios", 
    builtWith: ["Webflow"], 
    link: "https://www.cooksmillwhiskey.com", 
    featured: false 
  },
  { 
    slug: "tenrecx", 
    title: "TenrecX", 
    year: 2024, 
    summary:
      "Collaborated in the site design of the Tenrecx site using Webflow CMS. Implemented GSAP animations.",
    madeAt: "Springer Studios", 
    builtWith: ["Webflow", "jQuery", "Lottie", "GSAP"], 
    link: "https://www.tenrecx.com", 
    featured: false 
  },
  { 
    slug: "essential-personnel", 
    title: "Essential Personnel", 
    year: 2024, 
    summary:
      "Full site redesign and CMS platform development using Webflow and integrating JavaScript animation libraries. Essential Personnel is a SaaS, performance development and safety/wellness, platform designed for the public sector. The platform and website were built with fire, law enforcement, EMS and the municipal government workforces in mind.",
    madeAt: "Springer Studios", 
    builtWith: ["Webflow", "jQuery", "SwiperJS"], 
    link: "https://www.essper.com", 
    featured: false,
    images: [{ src: "/images/essper.png", alt: "Essential Personnel Homepage", width: 1144, height: 740 }],
  },
  { 
    slug: "springer-studios-redesign", 
    title: "Springer Studios Redesign", 
    year: 2024, 
    summary:
      "Collaborated on the site design and development of the new Springer Studios website. We pivoted from using WordPress CMS to using Webflow CMS.",
    madeAt: "Springer Studios", 
    builtWith: ["Webflow", "jQuery", "GSAP", "SwiperJS"], 
    link: "https://www.springerstudios.com", 
    featured: false 
  },
  { 
    slug: "infintegration", 
    title: "Infintegration", 
    year: 2024, 
    summary:
      "Built and deployed the Infintegration site.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "jQuery", "SwiperJS"], 
    link: "https://infintegration.com/", 
    featured: false 
  },
  { 
    slug: "cameron-art-museum", 
    title: "Cameron Art Museum", 
    year: 2023, 
    summary:
      "Built and deployed a full redesign of the Cameron Art Museum site.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://cameronartmuseum.org", 
    featured: false 
  },
  { 
    slug: "iredell-ready", 
    title: "Iredell Ready", 
    year: 2023, 
    summary:
      "Built and deployed a new site for Iredell Ready. Iredell Ready was established in 2022 in partnership with industry, academia, government, and the nonprofit community to identify, align, and enhance strategic priorities across the workforce development pipeline from early childhood education to retirement.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript", "SwiperJS"], 
    link: "https://iredellready.com", 
    featured: false 
  },
  { 
    slug: "honeycutt-construction-services", 
    title: "Honeycutt Construction Services", 
    year: 2023, 
    summary:
      "Built and deployed a full redesign for Honeycutt Construction Services.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://honeycuttcorp.com", 
    featured: false 
  },
  { 
    slug: "southeastern-community-college", 
    title: "Southeastern Community College", 
    year: 2023, 
    summary:
      "Built and deployed a full website redesign for Southeastern Community College.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://www.sccnc.edu", 
    featured: false 
  },
  {
    slug: "site-redesign",
    title: "Studsvik Website Redesign",
    year: 2023,
    summary:
      "Complete redesign with WordPress and PHP reusable templates.",
    madeAt: "Springer Studios",
    builtWith: ["WordPress", "PHP", "JavaScript"],
    link: "https://www.studsvik.com",
    featured: false,
    images: [{ src: "/images/Studsvik-2.png", alt: "Studsvik Homepage", width: 1349, height: 786 }],
  },
  { 
    slug: "durham-charter", 
    title: "Durham Charter", 
    year: 2023, 
    summary:
      "Built and deployed a full redesign for Durham Charter School.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://www.durhamcharter.org", 
    featured: false 
  },
  { 
    slug: "bladen-community-college", 
    title: "Bladen Community College", 
    year: 2022, 
    summary:
      "Built and deployed a full redesign for Bladen Community College.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript", "SQL"], 
    link: "https://www.bladencc.edu", 
    featured: false 
  },
  {
  slug: "james-sprunt-community-college",
  title: "James Sprunt Community College",
  year: 2022,
  summary:
    "Built and deployed a full redesign for James Sprunt Community College.",
  madeAt: "Springer Studios",
  builtWith: ["WordPress", "PHP", "JavaScript", "SQL"],
  link: "https://jamessprunt.edu", 
  featured: false,
},
  { 
    slug: "cape-fear-community-college", 
    title: "Cape Fear Community College", 
    year: 2022, 
    summary:
      "Collaborated on an overhaul of the Programs of Study structure and Course Registration API.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript", "SQL", "REST API"], 
    link: "https://cfcc.edu/", 
    featured: false 
  },
  { 
    slug: "trask-land-company-2022", 
    title: "Trask Land Company", 
    year: 2022, 
    summary:
      "Built and deployed a full redesign for Trask Land Company.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://trasklandco.com", 
    featured: false 
  },
  { 
    slug: "thomas-construction-group", 
    title: "Thomas Construction Group", 
    year: 2022, 
    summary:
      "Built and deployed a full redesign for Thomas Construction Company.",
    madeAt: "Springer Studios", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://thomasconstructiongroup.com", 
    featured: false 
  },
  { 
    slug: "mccord-contractors-inc", 
    title: "McCord Contractors Inc", 
    year: 2022, 
    summary:
      "Built and deployed a full redesign for McCord Contractors Inc.",
    madeAt: "HighClick Media", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://mccordcontractors.com", 
    featured: false 
  },
  { 
    slug: "silvercare", 
    title: "SilverCare", 
    year: 2022, 
    madeAt: "HighClick Media", 
    summary:
      "Built and deployed a full redesign for Silvercare.",
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://silvercareweb.com", 
    featured: false 
  },
  { 
    slug: "edge-dental-solutions", 
    title: "Edge Dental Solutions", 
    year: 2022, 
    summary:
      "Built and deployed a full redesign for Edge Dental Solutions.",
    madeAt: "HighClick Media", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://edgedentalsolutions.com", 
    featured: false 
  },
  { 
    slug: "td-goodwin", 
    title: "TD Goodwin", 
    year: 2021, 
    summary:
      "Built and deployed a full redesign for TD Goodwin Construction.",
    madeAt: "HighClick Media", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://www.tdgoodwin.com", 
    featured: false 
  },
  { 
    slug: "encounterworks-ehr", 
    title: "EncounterWorks EHR", 
    year: 2020, 
    summary:
      "Built and deployed a site for EncounterWorks EHR.",
    madeAt: "HighClick Media", 
    builtWith: ["WordPress", "PHP", "JavaScript"], 
    link: "https://encounterworks.com/", 
    featured: false 
  },
  { 
    slug: "hidden-talents-2018", 
    title: "Hidden Talents", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["React", "JavaScript", "Node.js"], 
    link: "https://github.com/itsrichardhaar/Hidden-Talents", 
    featured: false 
  },
  { 
    slug: "know-your-vote-2018", 
    title: "Know Your Vote", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["React", "JavaScript", "Node.js"], 
    link: "https://github.com/merinogeospatial/know-your-vote", 
    featured: false 
  },
  { 
    slug: "hijack-2018", 
    title: "HiJack", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["React", "JavaScript", "Node.js"], 
    link: "https://github.com/itsrichardhaar/HiJack/tree/master/Alice", 
    featured: false 
  },
  { 
    slug: "trivia-game-2018", 
    title: "Trivia Game", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["JavaScript"], 
    link: "https://github.com/itsrichardhaar/Homework-5/", 
    featured: false 
  },
  { 
    slug: "bamazon-app-2018", 
    title: "Bamazon App", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["Node.js"], 
    link: "https://github.com/itsrichardhaar/bamazon-app", 
    featured: false 
  },
  { 
    slug: "liri-node-app-2018", 
    title: "Liri Node App", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["Node.js"], 
    link: "https://github.com/itsrichardhaar/liri-node-app", 
    featured: false 
  },
  { 
    slug: "mongo-scraper-2018", 
    title: "Mongo Scraper", 
    year: 2018, 
    madeAt: "UNC Coding Project", 
    builtWith: ["JavaScript"], 
    link: "https://github.com/itsrichardhaar/mongo-scraper", 
    featured: false 
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Featured projects in home-page order. */
export function featuredProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity));
}
