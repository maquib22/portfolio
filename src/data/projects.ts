export type ProjectType = "Enterprise" | "Fintech" | "Personal" | "Internal Tools";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  type: ProjectType;
  stack: string[];
  period: string;
  company?: string;
  featured: boolean;
  nda?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  thumbnail: string; // color for placeholder
  accentColor: string;
  problem: string;
  approach: string;
  result: string;
  keyDecisions?: string[];
}

export const projects: Project[] = [
  {
    slug: "eko-global",
    title: "EkoGlobal",
    tagline: "Global-market marketing site for Eko Bharat Ventures Private Limited",
    description:
      "Designed and developed the EkoGlobal website from the ground up, targeting global markets with a responsive, high-performance UI built for international audiences.",
    type: "Enterprise",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    period: "Feb 2026 – Present",
    company: "Eko Bharat Ventures Private Limited",
    featured: true,
    thumbnail: "#1e1b4b",
    accentColor: "#6366f1",
    problem:
      "Eko needed a highly performant, international marketing website to represent their expansion to global markets with optimized Core Web Vitals and multi-locale UI layout integrity.",
    approach:
      "Chose Next.js for Static Site Generation (SSG) with optimized image and font delivery pipelines, coupled with Tailwind CSS for layout precision and TypeScript for strict structural typing.",
    result:
      "Delivered a modern, localized marketing engine with near-perfect Lighthouse performance scores and robust cross-browser reliability.",
    keyDecisions: [
      "SSG over Server-Side Rendering (SSR) to ensure maximum speed and lower server load",
      "Tailwind CSS for building scalable layout blocks with custom responsive variables",
      "NextJS image optimization formats (WebP, AVIF) to serve high-density mockups instantly"
    ],
  },
  {
    slug: "agent-banking",
    title: "Agent Banking Feature",
    tagline: "Admin dashboard enabling self-serve agent management",
    description:
      "Engineered an Agent Banking feature using React and TypeScript, enabling admins to register, update, and manage agent listings — improving operational efficiency for field banking operations.",
    type: "Fintech",
    stack: ["ReactJS", "TypeScript", "Tailwind CSS", "State Management"],
    period: "Feb 2026 – Present",
    company: "Eko Bharat Ventures Private Limited",
    featured: true,
    nda: true,
    thumbnail: "#1a1a2e",
    accentColor: "#f59e0b",
    problem:
      "Field banking operations relied on manual operations, leading to delays and error-prone registrations of field agent listings.",
    approach:
      "Developed a custom React dashboard with advanced list filtering, verification forms, and optimized state management to handle complex agent profiles.",
    result:
      "Successfully streamlined agent listing workflows, significantly reducing operational overhead for field banking operations.",
    keyDecisions: [
      "Modular components for multi-step agent registration forms to ease field verification steps",
      "RTK Query for state synchronization and quick optimistic updates",
      "Strict TypeScript typings for banking fields to prevent data mismatch during registry entry"
    ],
  },
  {
    slug: "eko-connect",
    title: "Eko Connect",
    tagline: "Internal connectivity and communication portal",
    description:
      "Developed Eko Connect — an internal connectivity portal built using React and TypeScript, streamlining communications across field teams and internal systems.",
    type: "Enterprise",
    stack: ["ReactJS", "TypeScript", "Tailwind CSS", "Webpack"],
    period: "Feb 2026 – Present",
    company: "Eko Bharat Ventures Private Limited",
    featured: false,
    nda: true,
    thumbnail: "#0f2027",
    accentColor: "#34d399",
    problem:
      "Internal services were scattered across multiple disjointed sub-panels, causing delays and friction in field communications.",
    approach:
      "Built a unified interface panel utilizing micro-frontend architecture principles to integrate different tools under a single navigation shell.",
    result:
      "Optimized developer agility and unified daily user workflows under a single, cohesive dashboard panel.",
  },
  {
    slug: "n8n-news-aggregation",
    title: "n8n News Aggregation",
    tagline: "Automated workflow for real-time market-fit news intelligence",
    description:
      "Built an n8n-based automation workflow for real-time market-fit news aggregation, enabling the organization to track relevant industry trends and make data-driven growth decisions.",
    type: "Internal Tools",
    stack: ["n8n", "JSON", "APIs", "Automation"],
    period: "Feb 2026 – Present",
    company: "Eko Bharat Ventures Private Limited",
    featured: false,
    thumbnail: "#0d1117",
    accentColor: "#818cf8",
    problem:
      "Product and marketing teams spent hours manually tracking market trends and fintech news across disparate external sources.",
    approach:
      "Created an automated aggregation pipeline with n8n scheduler, custom parsing, RSS triggers, and direct webhook delivery to internal Slack channels and databases.",
    result:
      "Automated news intelligence pipeline with zero manual upkeep, ensuring rapid insight discovery for key stakeholders.",
  },
  {
    slug: "kochava-search-ads",
    title: "Kochava Search Ads Maven",
    tagline: "Enterprise Angular mobile ad attribution and analytics platform",
    description:
      "Delivered high-performance dashboards with RxJS state management and AG Grid tables for complex ad data visualization.",
    type: "Enterprise",
    stack: ["Angular", "TypeScript", "RxJS", "NgRx", "AG Grid"],
    period: "2021 – 2023",
    company: "Softobiz Technologies Pvt. Ltd.",
    featured: true,
    nda: true,
    thumbnail: "#1a0a0a",
    accentColor: "#f87171",
    problem:
      "Displaying hundreds of thousands of attribution record entries caused browser freeze and laggy charts on the client side.",
    approach:
      "Implemented AG Grid with virtual rendering lists and RxJS operators to optimize heavy data stream pagination.",
    result:
      "Enabled interactive attribution views operating at 60fps even with massive datasets.",
  },
  {
    slug: "e-agent-healthcare",
    title: "e-Agent HealthCare",
    tagline: "Responsive patient portal and clinical system UI",
    description:
      "Designed and developed custom components for patient portal dashboard, ensuring strict WCAG accessibility guidelines.",
    type: "Enterprise",
    stack: ["ReactJS", "SCSS", "Material UI", "Accessibility"],
    period: "2021 – 2023",
    company: "Softobiz Technologies Pvt. Ltd.",
    featured: false,
    thumbnail: "#1e293b",
    accentColor: "#06b6d4",
    problem:
      "Patients and care assistants faced usability issues due to non-accessible, legacy UI tables and poor mobile rendering.",
    approach:
      "Redesigned tables and dashboard menus using Material UI with responsive layout grids, integrating screen reader tags and keyboard nav selectors.",
    result:
      "Enhanced user satisfaction by providing a clean, accessible layout built on modern frontend foundations.",
  },
  {
    slug: "stackways",
    title: "Stackways",
    tagline: "Cloud server automation dashboard UI",
    description:
      "Implemented rich data visualization and custom multi-step creation wizards for deploying cloud servers.",
    type: "Enterprise",
    stack: ["ReactJS", "Redux Toolkit", "Tailwind CSS", "Storybook.js"],
    period: "2021 – 2023",
    company: "Softobiz Technologies Pvt. Ltd.",
    featured: false,
    thumbnail: "#172554",
    accentColor: "#3b82f6",
    problem:
      "Users struggled with configuration options during server creation flows, leading to high drop-off rates.",
    approach:
      "Created a multi-step guided setup wizard with dynamic validation schema on each step, using Storybook.js to isolate and test components.",
    result:
      "Significantly decreased configuration errors and improved user activation rates.",
  },
  {
    slug: "cashel-family-office",
    title: "Cashel Family Office",
    tagline: "Wealth management portfolio portal",
    description:
      "Built client portfolio dashboard for wealth managers, rendering asset distribution graphs and investment tracking systems.",
    type: "Fintech",
    stack: ["ReactJS", "SCSS", "Figma", "Data Visualization"],
    period: "2021 – 2023",
    company: "Softobiz Technologies Pvt. Ltd.",
    featured: false,
    thumbnail: "#3f2f0f",
    accentColor: "#eab308",
    problem:
      "Asset managers needed clear visual representations of complex financial asset classes under active management.",
    approach:
      "Integrated charting libraries with highly customizable tooltips, mapping visual layouts directly from Figma design system guides.",
    result:
      "Successfully shipped interactive financial charts with responsive layouts for key wealth advisors.",
  },
  {
    slug: "hagfen",
    title: "Hagfen",
    tagline: "SaaS workflow and custom data panel system",
    description:
      "Collaborated in Agile teams to develop interactive multi-step data flow panels for industrial client platforms.",
    type: "Enterprise",
    stack: ["ReactJS", "Tailwind CSS", "Agile", "Scrum"],
    period: "2021 – 2023",
    company: "Softobiz Technologies Pvt. Ltd.",
    featured: false,
    thumbnail: "#022c22",
    accentColor: "#10b981",
    problem:
      "Complex operational inputs required a flexible SaaS form wizard with real-time feedback loops and API validation integration.",
    approach:
      "Engineered flexible layout schemas and handled high-performance form states using ReactJS and Tailwind CSS under strict Agile sprints.",
    result:
      "Boosted data submission speeds and lowered input errors across operations pipelines.",
  }
];

export const featuredProjects = projects.filter((p) => p.featured);
