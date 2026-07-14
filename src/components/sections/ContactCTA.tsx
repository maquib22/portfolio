"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, ExternalLink } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="py-20 md:py-28" id="contacts">
      <div className="container-main">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-divider mb-12"
        >
          <h2>
            <span className="hash">#</span>contacts
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="comment text-sm mb-4">{`// don't be a stranger`}</p>
            <h3 className="heading-lg mb-4">
              Let&apos;s build
              <br />
              <span style={{ color: "var(--color-accent)" }}>something real.</span>
            </h3>
            <p className="text-sm leading-loose mb-8" style={{ color: "#5c6370" }}>
              I&apos;m actively looking for a{" "}
              <span style={{ color: "#abb2bf" }}>senior / lead frontend role</span>. If you&apos;re building
              a product that needs someone who cares about performance, accessibility, and clean architecture
              — reach out.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary group">
                start a conversation
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
              <a href="mailto:hello@aquib.in" className="btn-ghost">
                <Mail size={14} />
                hello@aquib.in
              </a>
            </div>
          </motion.div>

          {/* Right — links terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="terminal">
              <div className="terminal-bar">
                <div className="terminal-dot" style={{ background: "#e06c75" }} />
                <div className="terminal-dot" style={{ background: "#e5c07b" }} />
                <div className="terminal-dot" style={{ background: "#98c379" }} />
                <span className="ml-2 text-xs" style={{ color: "#5c6370" }}>
                  contact.json
                </span>
              </div>
              <div className="terminal-body text-xs leading-loose">
                <p style={{ color: "#4b5263" }}>{`{`}</p>
                <p className="pl-4">
                  <span style={{ color: "#e06c75" }}>&quot;email&quot;</span>
                  <span style={{ color: "#abb2bf" }}>: </span>
                  <a
                    href="mailto:hello@aquib.in"
                    style={{ color: "#98c379" }}
                    className="hover:underline"
                  >
                    &quot;hello@aquib.in&quot;
                  </a>
                </p>
                <p className="pl-4">
                  <span style={{ color: "#e06c75" }}>&quot;linkedin&quot;</span>
                  <span style={{ color: "#abb2bf" }}>: </span>
                  <a
                    href="https://www.linkedin.com/in/maquib22/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#98c379" }}
                    className="hover:underline"
                  >
                    &quot;/in/maquib22&quot;
                  </a>
                </p>
                <p className="pl-4">
                  <span style={{ color: "#e06c75" }}>&quot;github&quot;</span>
                  <span style={{ color: "#abb2bf" }}>: </span>
                  <a
                    href="https://github.com/maquib22"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#98c379" }}
                    className="hover:underline"
                  >
                    &quot;maquib22&quot;
                  </a>
                </p>
                <p className="pl-4">
                  <span style={{ color: "#e06c75" }}>&quot;status&quot;</span>
                  <span style={{ color: "#abb2bf" }}>: </span>
                  <span style={{ color: "#98c379" }}>&quot;open to work&quot;</span>
                </p>
                <p className="pl-4">
                  <span style={{ color: "#e06c75" }}>&quot;response_time&quot;</span>
                  <span style={{ color: "#abb2bf" }}>: </span>
                  <span style={{ color: "#e5c07b" }}>&quot;&lt; 24 hours&quot;</span>
                </p>
                <p style={{ color: "#4b5263" }}>{`}`}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span style={{ color: "var(--color-accent)" }}>❯</span>
                  <span className="cursor-blink" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
