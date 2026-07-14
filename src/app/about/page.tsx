import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { experiences } from "@/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Aaquib — Frontend Developer & UI Developer with 5+ years of experience building scalable interfaces.",
};

const achievements = [
  "Encore – Power Team Award FY26 Q1",
  "Star of the Project",
  "Pat on the Back Award",
  "Trend Setter Award",
];

const certifications = [
  "Agile Project Management - by Google",
  "Foundations of Project Management - by Google",
  "JavaScript",
  "Responsive Web Design"
];

const workingStyle = [
  {
    title: "systems over patches",
    body: "I ask 'why' before 'how'. A fix that solves one instance but leaves the root cause in place isn't a fix.",
  },
  {
    title: "performance is a feature",
    body: "Slow is broken. Core Web Vitals and bundle analysis happen during build, not as a post-QA audit.",
  },
  {
    title: "accessible by default",
    body: "WCAG 2.1 AA isn't optional. Keyboard nav, ARIA, and screen reader checks happen during build.",
  },
  {
    title: "ship, then iterate",
    body: "Perfect is the enemy of shipped. I deliver working software, then improve — with data, not guesswork.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="container-main pt-10">
        {/* Header */}
        <p className="comment text-sm mb-4">{`// the human behind the keyboard`}</p>
        <h1 className="heading-xl mb-4">
          <span className="hash">#</span>about-me
        </h1>
        <p className="text-sm max-w-xl mb-14 leading-loose" style={{ color: "#5c6370" }}>
          Frontend Developer &amp; UI Developer. Ex Softobiz, Accenture. Currently at Eko Bharat Ventures Private Limited. Based in New Delhi.
        </p>

        {/* Bio */}
        <section className="mb-16 max-w-3xl">
          <div className="section-divider mb-6">
            <h2 className="heading-sm"><span className="hash">// </span>the story</h2>
          </div>
          <div className="space-y-4 text-sm leading-loose" style={{ color: "#abb2bf" }}>
            <p>
              I started at <span style={{ color: "#dcdfe4" }}>Softobiz Technologies Pvt. Ltd.</span> cutting my teeth as a UI Developer on React, Angular, and Vue across diverse domains.
              That&apos;s where I first got serious about performance, accessibility, data visualization, and complex multi-step workflows.
            </p>
            <p>
              Moving to <span style={{ color: "#dcdfe4" }}>Accenture</span> as a Web Developer pushed me into enterprise-level web development. I delivered 7+ large-scale projects, engineered responsive UIs, and integrated custom automation workflows that cut manual effort in half.
            </p>
            <p>
              Today, I&apos;m a Software Engineer at <span style={{ color: "#dcdfe4" }}>Eko Bharat Ventures Private Limited</span> building financial infrastructure features like Agent Banking self-serve tools and automated market aggregation systems.
            </p>
            <p>
              I&apos;m looking for a <span style={{ color: "var(--color-accent)" }}>senior or lead frontend role</span> where I can continue crafting high-performance interfaces, leading feature development, and collaborating in high-impact engineering teams.
            </p>
          </div>
        </section>

        {/* Experience timeline */}
        <section className="mb-16">
          <div className="section-divider mb-8">
            <h2 className="heading-sm"><span className="hash">// </span>experience</h2>
          </div>
          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <div key={exp.company} className="timeline-item" style={{ paddingBottom: i < experiences.length - 1 ? "2.5rem" : "0" }}>
                <div className="project-card p-5 ml-2">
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
                  <p className="text-xs leading-relaxed mb-3" style={{ color: "#5c6370" }}>{exp.description}</p>
                  <ul className="space-y-1.5 mb-3">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs" style={{ color: "#abb2bf" }}>
                        <span style={{ color: "var(--color-accent)" }}>›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    {exp.stack.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Working style */}
        <section className="mb-16">
          <div className="section-divider mb-8">
            <h2 className="heading-sm"><span className="hash">// </span>how I work</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {workingStyle.map((item) => (
              <div key={item.title} className="project-card p-5">
                <p className="text-xs font-semibold mb-2" style={{ color: "var(--color-accent)" }}>
                  {`// ${item.title}`}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#5c6370" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16">
          <div className="section-divider mb-6">
            <h2 className="heading-sm"><span className="hash">// </span>achievements &amp; recognition</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {achievements.map((a) => (
              <span key={a} className="badge">
                <Trophy size={10} strokeWidth={2} />
                {a}
              </span>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-16">
          <div className="section-divider mb-6">
            <h2 className="heading-sm"><span className="hash">// </span>certifications</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {certifications.map((c) => (
              <span key={c} className="badge" style={{ borderColor: "rgba(97,175,239,0.3)", background: "rgba(97,175,239,0.07)", color: "#61afef" }}>
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* Current learning */}
        <section className="mb-12 max-w-2xl">
          <div className="section-divider mb-6">
            <h2 className="heading-sm"><span className="hash">// </span>currently learning</h2>
          </div>
          <div className="terminal">
            <div className="terminal-bar">
              <div className="terminal-dot" style={{ background: "#e06c75" }} />
              <div className="terminal-dot" style={{ background: "#e5c07b" }} />
              <div className="terminal-dot" style={{ background: "#98c379" }} />
              <span className="ml-2 text-xs" style={{ color: "#5c6370" }}>learning.log</span>
            </div>
            <div className="terminal-body text-xs space-y-1.5">
              <div className="flex items-start gap-2">
                <span style={{ color: "var(--color-accent)" }}>❯</span>
                <span style={{ color: "#98c379" }}>JS internals</span>
                <span style={{ color: "#5c6370" }}>— event loop, V8 JIT, microtask queue</span>
              </div>
              <div className="flex items-start gap-2">
                <span style={{ color: "var(--color-accent)" }}>❯</span>
                <span style={{ color: "#98c379" }}>React internals</span>
                <span style={{ color: "#5c6370" }}>— Fiber, reconciler, concurrent mode</span>
              </div>
              <div className="flex items-start gap-2">
                <span style={{ color: "var(--color-accent)" }}>❯</span>
                <span style={{ color: "#98c379" }}>DSA fundamentals</span>
                <span style={{ color: "#5c6370" }}>— for senior-level interviews</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span style={{ color: "var(--color-accent)" }}>❯</span>
                <span className="cursor-blink" />
              </div>
            </div>
          </div>
        </section>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary group">
            get in touch
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link href="/resume" className="btn-ghost">
            view resume
          </Link>
        </div>
      </div>
    </div>
  );
}
