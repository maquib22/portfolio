export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    company: "Eko Bharat Ventures Private Limited",
    role: "Software Engineer",
    period: "Feb 2026 – Present",
    location: "New Delhi, India",
    description:
      "Engineered core features and platform interfaces for field banking operations, leading frontend delivery and system integrations.",
    highlights: [
      "Engineered an Agent Banking feature using React and TypeScript, enabling admins to register, update, and manage agent listings — improving operational efficiency for field banking operations.",
      "Designed and developed the EkoGlobal website from the ground up, targeting global markets with a responsive, high-performance UI built for international audiences.",
      "Built an n8n-based automation workflow for real-time market-fit news aggregation, enabling the organization to track relevant industry trends and make data-driven growth decisions."
    ],
    stack: ["React", "TypeScript", "Next.js", "n8n", "Tailwind CSS"],
  },
  {
    company: "Accenture",
    role: "Web Developer",
    period: "Jul 2024 – Feb 2026",
    location: "Di-Hybrid",
    description:
      "Delivered high-performance, accessible enterprise web applications while optimization of developer workflows and automation.",
    highlights: [
      "Delivered 7+ enterprise-level web development projects across diverse industries, ensuring each met strict quality, performance, and accessibility standards.",
      "Designed and integrated automation scripts/tools into existing development workflows, cutting manual effort by 50%, improving delivery speed, and enabling 40–50% reduction in full-time equivalent (FTE) workload.",
      "Engineered responsive, accessible, and high-performance UIs using modern frontend technologies, significantly improving user engagement and satisfaction.",
      "Partnered with cross-functional teams — including designers, backend developers, and QA — to ensure seamless integration, timely delivery, and full alignment with client objectives."
    ],
    stack: ["Angular", "ReactJS", "TypeScript", "RxJS", "NgRx", "Accessibility"],
  },
  {
    company: "Softobiz Technologies Pvt. Ltd.",
    role: "UI Developer",
    period: "Mar 2021 – Dec 2023",
    location: "Hybrid",
    description:
      "Developed client-facing web applications with focus on rich data visualization and multi-step custom user flows.",
    highlights: [
      "Developed and delivered 6+ web applications across diverse domains using React, Angular, and Vue.",
      "Designed responsive, intuitive UIs improving usability, accessibility, and overall user experience.",
      "Implemented data visualization features and complex multi-step workflows for SaaS and enterprise platforms.",
      "Collaborated in Agile teams, ensuring on-time delivery and seamless integration with backend systems."
    ],
    stack: ["React", "Angular", "Vue", "TypeScript", "SCSS", "Agile"],
  },
];

export const stats = [
  { value: "5", label: "Years of experience", suffix: "+" },
  { value: "3", label: "Companies", suffix: "" },
  { value: "15", label: "Shipped products", suffix: "+" },
  { value: "98", label: "Lighthouse score", suffix: "+" },
];
