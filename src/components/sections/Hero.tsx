"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

const titles = [
  "Frontend Engineer",
  "React Specialist",
  "UI Architect",
  "Performance Nerd",
];

function useTypewriter(words: string[], speed = 80, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex <= current.length) {
      setDisplay(current.slice(0, charIndex));
      timeout = setTimeout(() => setCharIndex((c) => c + 1), speed);
    } else if (!deleting && charIndex > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      setDisplay(current.slice(0, charIndex - 1));
      timeout = setTimeout(() => setCharIndex((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
      timeout = setTimeout(() => setCharIndex(0), 200);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return display;
}

const stats = [
  { value: "5+", label: "years exp." },
  { value: "3", label: "companies" },
  { value: "15+", label: "products shipped" },
  { value: "98", label: "lighthouse score" },
];

export default function Hero() {
  const title = useTypewriter(titles);

  return (
    <section
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
      id="home"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 grid-dots opacity-100" />

      {/* Subtle corner glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(199,120,221,0.08) 0%, transparent 65%)",
        }}
      />

      <div className="container-main relative w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">
          {/* Left — Text */}
          <div>
            {/* Comment line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="comment text-sm mb-6"
            >
              {`// hello, world`}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="heading-xl mb-2"
            >
              Md Aaquib Asrar
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-1 mb-6 text-xl font-semibold"
            >
              <span style={{ color: "var(--color-accent)" }}>&gt;</span>
              <span style={{ color: "var(--color-cyan)" }}>{title}</span>
              <span className="cursor-blink" />
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-1.5 text-sm mb-6"
              style={{ color: "#5c6370" }}
            >
              <MapPin size={13} strokeWidth={1.8} style={{ color: "var(--color-accent)" }} />
              New Delhi, India · Open to remote
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm leading-loose mb-8 max-w-md"
              style={{ color: "#abb2bf" }}
            >
              I build interfaces that hold up under real production load — from fintech dashboards to
              global marketing sites. React &amp; TypeScript are my daily drivers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link href="/work" className="btn-primary group">
                view my work
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
              <Link href="/contact" className="btn-ghost">
                get in touch
              </Link>
            </motion.div>

            {/* Availability pulse */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: "#5c6370" }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ background: "var(--color-green)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-1.5 w-1.5"
                  style={{ background: "var(--color-green)" }}
                />
              </span>
              available for senior / lead roles
            </motion.div>
          </div>

          {/* Right — Terminal card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="terminal">
              {/* Terminal title bar */}
              <div className="terminal-bar">
                <div className="terminal-dot" style={{ background: "#e06c75" }} />
                <div className="terminal-dot" style={{ background: "#e5c07b" }} />
                <div className="terminal-dot" style={{ background: "#98c379" }} />
                <span className="ml-2 text-xs" style={{ color: "#5c6370" }}>
                  aaquib — zsh
                </span>
              </div>
              <div className="terminal-body text-xs leading-loose">
                <TerminalLines />
              </div>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-4 mt-3 border"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`p-3 text-center ${i < stats.length - 1 ? "border-r" : ""}`}
                  style={{ borderColor: "rgba(255,255,255,0.07)" }}
                >
                  <div
                    className="text-lg font-bold leading-none mb-0.5"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs leading-tight" style={{ color: "#5c6370" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs" style={{ color: "#4b5263" }}>
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-6"
          style={{ background: "linear-gradient(to bottom, #4b5263, transparent)" }}
        />
      </motion.div>
    </section>
  );
}

function TerminalLines() {
  const [step, setStep] = useState(0);

  const lines = [
    { prompt: "~", cmd: "whoami", delay: 400 },
    { output: "md_aaquib_asrar", delay: 600 },
    { prompt: "~", cmd: "cat skills.json | head -5", delay: 1000 },
    {
      output: `{
  "languages": ["TypeScript", "JavaScript"],
  "frameworks": ["React", "Next.js", "Angular"],
  "current": "Eko Bharat Ventures",
  "xp": "5 years"
}`,
      delay: 1400,
    },
    { prompt: "~", cmd: "git log --oneline -3", delay: 2200 },
    { output: "a3f12b0 shipped agent-banking feature", delay: 2500 },
    { output: "9c8e21d built EkoGlobal with i18n", delay: 2700 },
    { output: "4d1a99c migrated to micro-frontend arch", delay: 2900 },
    { prompt: "~", cmd: "", delay: 3300, cursor: true },
  ];

  useEffect(() => {
    const timers = lines.map((line, i) =>
      setTimeout(() => setStep(i + 1), line.delay)
    );
    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-0.5">
      {lines.slice(0, step).map((line, i) => (
        <div key={i}>
          {line.prompt ? (
            <div className="flex items-center gap-1.5">
              <span style={{ color: "var(--color-accent)" }}>❯</span>
              <span style={{ color: "#dcdfe4" }}>{line.cmd}</span>
              {line.cursor && <span className="cursor-blink" />}
            </div>
          ) : (
            <div
              className="pl-4 whitespace-pre-wrap"
              style={{ color: "#98c379" }}
            >
              {line.output}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
