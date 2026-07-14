import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const typeColor: Record<string, string> = {
  Enterprise: "#61afef",
  Fintech: "#e5c07b",
  Personal: "#98c379",
  "Internal Tools": "#c778dd",
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const accent = typeColor[project.type] || "#c778dd";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/work/${project.slug}`} className="project-card block h-full group">
        {/* Top accent line */}
        <div
          className="h-px w-full transition-all duration-300"
          style={{ background: `linear-gradient(to right, ${accent}66, transparent)` }}
        />

        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-xs font-medium px-2 py-0.5 border"
                style={{
                  color: accent,
                  borderColor: `${accent}33`,
                  background: `${accent}10`,
                }}
              >
                {project.type}
              </span>
              {project.nda && (
                <span
                  className="text-xs flex items-center gap-1 px-2 py-0.5 border"
                  style={{ color: "#5c6370", borderColor: "rgba(255,255,255,0.07)" }}
                >
                  <Lock size={9} strokeWidth={2} />
                  NDA
                </span>
              )}
            </div>
            <ArrowUpRight
              size={15}
              className="shrink-0 mt-0.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              style={{ color: "#4b5263" }}
            />
          </div>

          {/* Title */}
          <h3
            className="text-sm font-semibold mb-2 transition-colors duration-200 group-hover:text-white"
            style={{ color: "#dcdfe4" }}
          >
            {project.title}
          </h3>

          {/* Tagline */}
          <p className="text-xs leading-relaxed mb-4" style={{ color: "#5c6370" }}>
            {project.tagline}
          </p>

          {/* Divider */}
          <div className="border-t mb-4" style={{ borderColor: "rgba(255,255,255,0.05)" }} />

          {/* Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="tech-tag" style={{ color: "#4b5263" }}>
                +{project.stack.length - 5}
              </span>
            )}
          </div>

          {/* Period */}
          <p className="text-xs mt-3" style={{ color: "#4b5263" }}>
            {project.period}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
