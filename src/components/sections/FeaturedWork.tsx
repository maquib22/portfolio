"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ui/ProjectCard";
import { featuredProjects } from "@/data/projects";

export default function FeaturedWork() {
  return (
    <section className="py-20 md:py-28" id="works">
      <div className="container-main">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-10"
        >
          <div className="section-divider flex-1">
            <h2>
              <span className="hash">#</span>works
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs ml-6 transition-colors duration-200 group"
            style={{ color: "var(--color-accent)" }}
          >
            view all
            <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-4">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 sm:hidden text-center"
        >
          <Link href="/work" className="btn-primary inline-flex text-xs">
            view all projects
            <ArrowRight size={13} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
