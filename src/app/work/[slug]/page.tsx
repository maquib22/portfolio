import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Lock } from "lucide-react";
import { projects } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.tagline };
}

const typeColor: Record<string, string> = {
  Enterprise: "#61afef",
  Fintech: "#e5c07b",
  Personal: "#98c379",
  "Internal Tools": "#c778dd",
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const accent = typeColor[project.type] || "#c778dd";

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Accent top line */}
      <div className="h-px w-full" style={{ background: `linear-gradient(to right, ${accent}55, transparent)` }} />

      <div className="container-main pt-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs mb-8" style={{ color: "#5c6370" }}>
          <Link href="/work" className="flex items-center gap-1 hover:text-white transition-colors">
            <ArrowLeft size={12} />
            works
          </Link>
          <span>/</span>
          <span style={{ color: "#abb2bf" }}>{project.title}</span>
        </div>

        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className="text-xs px-2 py-0.5 border font-medium"
              style={{ color: accent, borderColor: `${accent}33`, background: `${accent}10` }}
            >
              {project.type}
            </span>
            {project.nda && (
              <span
                className="text-xs flex items-center gap-1 px-2 py-0.5 border"
                style={{ color: "#5c6370", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <Lock size={9} />
                NDA — data anonymised
              </span>
            )}
          </div>

          <h1 className="heading-xl mb-3">{project.title}</h1>
          <p className="text-sm max-w-2xl leading-loose" style={{ color: "#5c6370" }}>
            {project.tagline}
          </p>

          {/* Meta */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t"
            style={{ borderColor: "rgba(255,255,255,0.06)" }}
          >
            {project.company && (
              <div>
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#4b5263" }}>company</p>
                <p className="text-sm" style={{ color: "#dcdfe4" }}>{project.company}</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#4b5263" }}>period</p>
              <p className="text-sm" style={{ color: "#dcdfe4" }}>{project.period}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#4b5263" }}>type</p>
              <p className="text-sm" style={{ color: accent }}>{project.type}</p>
            </div>
            {(project.liveUrl || project.githubUrl) && (
              <div>
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "#4b5263" }}>links</p>
                <div className="flex gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs flex items-center gap-1 transition-colors"
                      style={{ color: "var(--color-accent)" }}
                    >
                      <ExternalLink size={11} /> live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs flex items-center gap-1 transition-colors"
                      style={{ color: "var(--color-accent)" }}
                    >
                      <ExternalLink size={11} /> github
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Case study body */}
        <div className="max-w-3xl space-y-12">
          {/* Overview */}
          <section>
            <p className="comment text-xs mb-3">{`// 01 — overview`}</p>
            <p className="text-sm leading-loose" style={{ color: "#abb2bf" }}>{project.description}</p>
          </section>

          {/* Problem */}
          <section>
            <p className="comment text-xs mb-3">{`// 02 — the problem`}</p>
            <div
              className="border-l-2 pl-5 py-1"
              style={{ borderColor: "#e5c07b" }}
            >
              <p className="text-sm leading-loose" style={{ color: "#abb2bf" }}>{project.problem}</p>
            </div>
          </section>

          {/* Approach */}
          <section>
            <p className="comment text-xs mb-3">{`// 03 — the approach`}</p>
            <p className="text-sm leading-loose mb-6" style={{ color: "#abb2bf" }}>{project.approach}</p>

            {project.keyDecisions && project.keyDecisions.length > 0 && (
              <div className="terminal">
                <div className="terminal-bar">
                  <div className="terminal-dot" style={{ background: "#e06c75" }} />
                  <div className="terminal-dot" style={{ background: "#e5c07b" }} />
                  <div className="terminal-dot" style={{ background: "#98c379" }} />
                  <span className="ml-2 text-xs" style={{ color: "#5c6370" }}>key-decisions.md</span>
                </div>
                <div className="terminal-body text-xs space-y-2">
                  {project.keyDecisions.map((d, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span style={{ color: "var(--color-accent)" }}>❯</span>
                      <span style={{ color: "#abb2bf" }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Result */}
          <section>
            <p className="comment text-xs mb-3">{`// 04 — the result`}</p>
            <div
              className="border-l-2 pl-5 py-1"
              style={{ borderColor: "#98c379" }}
            >
              <p className="text-sm leading-loose" style={{ color: "#abb2bf" }}>{project.result}</p>
            </div>
          </section>

          {/* Stack */}
          <section>
            <p className="comment text-xs mb-3">{`// stack`}</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
          </section>

          {/* NDA note */}
          {project.nda && (
            <p className="comment text-xs">
              {`// confidential: architecture & outcomes only — sensitive data omitted per standard NDA practice`}
            </p>
          )}
        </div>

        {/* Prev / Next */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 pt-8 border-t"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className="project-card group p-5 flex flex-col"
            >
              <span className="text-xs flex items-center gap-1 mb-2" style={{ color: "#4b5263" }}>
                <ArrowLeft size={11} /> prev
              </span>
              <span className="text-sm font-medium group-hover:text-white transition-colors" style={{ color: "#abb2bf" }}>
                {prev.title}
              </span>
            </Link>
          ) : <div />}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="project-card group p-5 flex flex-col items-end"
            >
              <span className="text-xs flex items-center gap-1 mb-2" style={{ color: "#4b5263" }}>
                next <ArrowRight size={11} />
              </span>
              <span className="text-sm font-medium group-hover:text-white transition-colors" style={{ color: "#abb2bf" }}>
                {next.title}
              </span>
            </Link>
          ) : <div />}
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-xs mt-8 transition-colors"
          style={{ color: "#5c6370" }}
        >
          <ArrowLeft size={11} />
          back to all works
        </Link>
      </div>
    </div>
  );
}
