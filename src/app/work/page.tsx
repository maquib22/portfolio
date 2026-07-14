"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import type { ProjectType } from "@/data/projects";

const allTypes: (ProjectType | "all")[] = ["all", "Enterprise", "Fintech", "Personal", "Internal Tools"];

export default function WorkPage() {
  const [active, setActive] = useState<ProjectType | "all">("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.type === active);

  return (
    <div className="min-h-screen pt-24 pb-24">
      {/* Header */}
      <div className="container-main pt-10 pb-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="comment text-sm mb-4"
        >
          {`// a selection of things I've shipped`}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="heading-xl mb-2"
        >
          <span className="hash">#</span>works
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-sm max-w-lg"
          style={{ color: "#5c6370" }}
        >
          Enterprise products, personal builds, and technical assignments — across 5 years and 3 companies.
        </motion.p>
      </div>

      <div className="container-main">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Filter projects by type"
        >
          {allTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActive(type)}
              aria-pressed={active === type}
              className="text-xs px-3 py-1.5 border transition-all duration-200 font-mono"
              style={{
                borderColor: active === type ? "var(--color-accent)" : "rgba(255,255,255,0.08)",
                color: active === type ? "var(--color-accent)" : "#5c6370",
                background: active === type ? "var(--color-accent-dim)" : "transparent",
              }}
            >
              {active === type && <span className="mr-1">›</span>}
              {type}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center comment text-sm">
            {`// no projects found for this filter`}
          </p>
        )}

        {/* NDA note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="comment text-xs mt-10"
        >
          {`// NDA projects: architecture & outcomes only — sensitive data omitted per standard practice`}
        </motion.p>
      </div>
    </div>
  );
}
