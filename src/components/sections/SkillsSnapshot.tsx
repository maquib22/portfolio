"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", level: 92 },
      { name: "JavaScript (ES2024)", level: 95 },
      { name: "HTML5 / CSS3", level: 90 },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "React", level: 94 },
      { name: "Next.js", level: 88 },
      { name: "Angular", level: 82 },
      { name: "Vue.js", level: 72 },
    ],
  },
  {
    title: "Styling & Motion",
    skills: [
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 80 },
      { name: "CSS Animations", level: 85 },
    ],
  },
  {
    title: "State Management",
    skills: [
      { name: "Redux Toolkit / RTK Query", level: 86 },
      { name: "React Query", level: 85 },
      { name: "NgRx / RxJS", level: 78 },
      { name: "Zustand", level: 80 },
    ],
  },
  {
    title: "Tooling",
    skills: [
      { name: "Git & GitHub Actions", level: 88 },
      { name: "Webpack / Vite", level: 82 },
      { name: "Vitest / Jest", level: 78 },
      { name: "Vercel / Docker basics", level: 75 },
    ],
  },
  {
    title: "Quality & A11y",
    skills: [
      { name: "WCAG 2.1 AA", level: 85 },
      { name: "Core Web Vitals", level: 88 },
      { name: "Lighthouse audits", level: 90 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const fillRef = useRef<HTMLDivElement>(null);
  const observed = useRef(false);

  useEffect(() => {
    const el = fillRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !observed.current) {
          observed.current = true;
          setTimeout(() => {
            if (fillRef.current) fillRef.current.style.width = `${level}%`;
          }, delay);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el.parentElement!);
    return () => obs.disconnect();
  }, [level, delay]);

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs" style={{ color: "#abb2bf" }}>
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color: "var(--color-accent)" }}>
          {level}
        </span>
      </div>
      <div className="xp-track">
        <div ref={fillRef} className="xp-fill" style={{ width: "0%" }} />
      </div>
    </div>
  );
}

export default function SkillsSnapshot() {
  return (
    <section className="py-20 md:py-28" id="skills">
      <div className="container-main">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-divider mb-10"
        >
          <h2>
            <span className="hash">#</span>skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: ci * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="project-card p-5"
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4 pb-3 border-b"
                style={{ color: "var(--color-accent)", borderColor: "rgba(255,255,255,0.06)" }}
              >
                {cat.title}
              </p>
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={ci * 100 + si * 80}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="comment text-xs text-center mt-10"
        >
          {`// skills are tools, not trophies — the problems I've solved matter more`}
        </motion.p>
      </div>
    </section>
  );
}
