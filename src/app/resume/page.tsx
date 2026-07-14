import type { Metadata } from "next";
import { Download, Award, Briefcase, GraduationCap, Trophy, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Md Aaquib Asrar — Frontend Developer & UI Developer.",
};

const experience = [
  {
    role: "Software Engineer",
    company: "Eko Bharat Ventures Private Limited",
    period: "Feb 2026 – Present",
    location: "New Delhi, India",
    bullets: [
      "Engineered an Agent Banking feature using React and TypeScript, enabling admins to register, update, and manage agent listings — improving operational efficiency for field banking operations.",
      "Designed and developed the EkoGlobal website from the ground up, targeting global markets with a responsive, high-performance UI built for international audiences.",
      "Built an n8n-based automation workflow for real-time market-fit news aggregation, enabling the organization to track relevant industry trends and make data-driven growth decisions."
    ],
    stack: ["React", "TypeScript", "Next.js", "n8n", "Tailwind CSS"],
  },
  {
    role: "Web Developer",
    company: "Accenture",
    period: "Jul 2024 – Feb 2026",
    location: "Di-Hybrid",
    bullets: [
      "Delivered 7+ enterprise-level web development projects across diverse industries, ensuring each met strict quality, performance, and accessibility standards.",
      "Designed and integrated automation scripts/tools into existing development workflows, cutting manual effort by 50%, improving delivery speed, and enabling 40–50% reduction in full-time equivalent (FTE) workload.",
      "Engineered responsive, accessible, and high-performance UIs using modern frontend technologies, significantly improving user engagement and satisfaction.",
      "Partnered with cross-functional teams — including designers, backend developers, and QA — to ensure seamless integration, timely delivery, and full alignment with client objectives."
    ],
    stack: ["Angular", "ReactJS", "TypeScript", "RxJS", "NgRx", "Accessibility"],
  },
  {
    role: "UI Developer",
    company: "Softobiz Technologies Pvt. Ltd.",
    period: "Mar 2021 – Dec 2023",
    location: "Hybrid",
    bullets: [
      "Developed and delivered 6+ web applications across diverse domains using React, Angular, and Vue.",
      "Designed responsive, intuitive UIs improving usability, accessibility, and overall user experience.",
      "Implemented data visualization features and complex multi-step workflows for SaaS and enterprise platforms.",
      "Collaborated in Agile teams, ensuring on-time delivery and seamless integration with backend systems."
    ],
    stack: ["React", "Angular", "Vue", "TypeScript", "SCSS", "Agile"],
  },
];

const skills = [
  { group: "Frontend Technologies", items: "JavaScript · HTML5 · CSS3 · SCSS · TypeScript" },
  { group: "Frameworks & Libraries", items: "ReactJS · NextJS · Tailwind CSS · Bootstrap · Material UI · Storybook.js" },
  { group: "AI Tools", items: "Lovable · Base44" },
  { group: "Version Control", items: "Git · GitHub" },
  { group: "Methodologies", items: "Agile Development · Scrum" },
  { group: "Core Competencies", items: "State management · Bug fixing · Figma · Performance Optimization · Problem-Solving · Communication · Teamwork · Adaptability" },
];

const certs = [
  "Agile Project Management - by Google",
  "Foundations of Project Management - by Google",
  "JavaScript",
  "Responsive Web Design"
];

const achievements = [
  "Encore – Power Team Award FY26 Q1",
  "Star of the Project",
  "Pat on the Back Award",
  "Trend Setter Award"
];

const extras = [
  { title: "Team Leadership", detail: "Led small teams, managed tasks, and ensured timely delivery." },
  { title: "Member, Ministry of Fun", detail: "Organized and conducted multiple corporate and team-building events, fostering a positive and engaging work culture." }
];

export default function ResumePage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="container-main pt-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="comment text-sm mb-4">{`// download or read inline`}</p>
            <h1 className="heading-xl">
              <span className="hash">#</span>resume
            </h1>
            <p className="text-sm mt-2" style={{ color: "#5c6370" }}>
              Md Aaquib Asrar · Frontend Developer &amp; UI Developer
            </p>
          </div>
          <a
            href="/Md_Aaquib_Asrar_Resume.pdf"
            download
            className="btn-primary shrink-0 inline-flex"
          >
            <Download size={14} />
            download PDF
          </a>
        </div>

        {/* Contact line */}
        <div
          className="flex flex-wrap gap-4 text-xs mb-12 pb-6 border-b"
          style={{ borderColor: "rgba(255,255,255,0.06)", color: "#5c6370" }}
        >
          <a href="mailto:hello@aquib.in" className="hover:text-white transition-colors">hello@aquib.in</a>
          <span style={{ color: "#3a3a50" }}>·</span>
          <a href="mailto:maquib22@gmail.com" className="hover:text-white transition-colors">maquib22@gmail.com</a>
          <span style={{ color: "#3a3a50" }}>·</span>
          <span style={{ color: "#abb2bf" }}>+91 7903171042</span>
          <span style={{ color: "#3a3a50" }}>·</span>
          <a href="https://www.linkedin.com/in/maquib22/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">linkedin/maquib22</a>
          <span style={{ color: "#3a3a50" }}>·</span>
          <a href="https://github.com/maquib22" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">github/maquib22</a>
          <span style={{ color: "#3a3a50" }}>·</span>
          <span>New Delhi, India</span>
        </div>

        <div className="space-y-14 max-w-3xl">
          {/* Experience */}
          <section>
            <div className="section-divider mb-8">
              <h2 className="heading-sm"><span className="hash">// </span>experience</h2>
            </div>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.company} className="project-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-sm font-semibold" style={{ color: "#dcdfe4" }}>{exp.role}</h3>
                      <p className="text-xs mt-0.5" style={{ color: "var(--color-accent)" }}>{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className="text-xs border px-2 py-0.5"
                        style={{ color: "#5c6370", borderColor: "rgba(255,255,255,0.07)" }}
                      >
                        {exp.period}
                      </span>
                      <p className="text-xs mt-1" style={{ color: "#4b5263" }}>{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 mb-4">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs" style={{ color: "#5c6370" }}>
                        <span style={{ color: "var(--color-accent)" }}>›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div
                    className="flex flex-wrap gap-1.5 pt-3 border-t"
                    style={{ borderColor: "rgba(255,255,255,0.05)" }}
                  >
                    {exp.stack.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section>
            <div className="section-divider mb-8">
              <h2 className="heading-sm"><span className="hash">// </span>skills</h2>
            </div>
            <div className="project-card p-5 space-y-4">
              {skills.map((s) => (
                <div key={s.group} className="flex gap-4">
                  <span
                    className="text-xs w-28 shrink-0 pt-0.5"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {s.group}
                  </span>
                  <span className="text-xs leading-relaxed" style={{ color: "#5c6370" }}>
                    {s.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <div className="section-divider mb-8">
              <h2 className="heading-sm"><span className="hash">// </span>education</h2>
            </div>
            <div className="project-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: "#dcdfe4" }}>
                    Bachelor of Technology (Electronics &amp; Communication Engineering)
                  </h3>
                  <p className="text-xs mt-1" style={{ color: "#5c6370" }}>
                    Chandigarh Engineering College, Landran, Mohali
                  </p>
                </div>
                <span
                  className="text-xs border px-2 py-0.5"
                  style={{ color: "#5c6370", borderColor: "rgba(255,255,255,0.07)" }}
                >
                  2020
                </span>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section>
            <div className="section-divider mb-6">
              <h2 className="heading-sm"><span className="hash">// </span>certifications</h2>
            </div>
            <div className="project-card p-5">
              <ul className="space-y-2">
                {certs.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-xs" style={{ color: "#5c6370" }}>
                    <span style={{ color: "var(--color-accent)" }}>›</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Achievements */}
          <section>
            <div className="section-divider mb-6">
              <h2 className="heading-sm"><span className="hash">// </span>achievements &amp; recognition</h2>
            </div>
            <div className="project-card p-5">
              <ul className="space-y-2">
                {achievements.map((a) => (
                  <li key={a} className="flex items-start gap-2 text-xs" style={{ color: "#5c6370" }}>
                    <span style={{ color: "var(--color-gold)" }}>›</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Extra */}
          <section>
            <div className="section-divider mb-6">
              <h2 className="heading-sm"><span className="hash">// </span>extra</h2>
            </div>
            <div className="project-card p-5 space-y-4">
              {extras.map((e) => (
                <div key={e.title}>
                  <h4 className="text-xs font-semibold mb-1" style={{ color: "#dcdfe4" }}>{e.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: "#5c6370" }}>{e.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PDF note */}
          <p className="comment text-xs">
            {`// drop Md_Aaquib_Asrar_Resume.pdf into /public to enable the download button`}
          </p>
        </div>
      </div>
    </div>
  );
}
