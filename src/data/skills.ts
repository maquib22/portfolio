import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Layers,
  Bot,
  Wrench,
  ShieldCheck,
  Accessibility,
} from "lucide-react";

export interface SkillGroup {
  category: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Technologies",
    icon: Code2,
    skills: ["JavaScript", "HTML5", "CSS3", "SCSS", "TypeScript"],
  },
  {
    category: "Frameworks & Libraries",
    icon: Layers,
    skills: ["ReactJS", "NextJS", "Tailwind CSS", "Bootstrap", "Material UI", "Storybook.js"],
  },
  {
    category: "AI Tools",
    icon: Bot,
    skills: ["Lovable", "Base44"],
  },
  {
    category: "Version Control & Collaboration",
    icon: Wrench,
    skills: ["Git", "GitHub"],
  },
  {
    category: "Methodologies",
    icon: ShieldCheck,
    skills: ["Agile Development", "Scrum"],
  },
  {
    category: "Core Competencies",
    icon: Accessibility,
    skills: [
      "State management",
      "Bug fixing",
      "Figma",
      "Performance Optimization",
      "Problem-Solving",
      "Communication",
      "Teamwork",
      "Adaptability",
    ],
  },
];
