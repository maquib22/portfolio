"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Send, CheckCircle, ExternalLink, Briefcase } from "lucide-react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const onChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const channels = [
    { id: "contact-email-link", href: "mailto:hello@aquib.in", icon: Mail, label: "email", value: "hello@aquib.in", external: false },
    { id: "contact-linkedin-link", href: "https://www.linkedin.com/in/maquib22/", icon: Briefcase, label: "linkedin", value: "/in/maquib22", external: true },
    { id: "contact-github-link", href: "https://github.com/maquib22", icon: ExternalLink, label: "github", value: "maquib22", external: true },
  ];

  return (
    <div className="min-h-screen pt-24 pb-24">
      <div className="container-main pt-10">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="comment text-sm mb-4"
        >
          {`// let's talk`}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="heading-xl mb-2"
        >
          <span className="hash">#</span>contacts
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-sm max-w-md mb-12 leading-loose"
          style={{ color: "#5c6370" }}
        >
          Have a role in mind, a project, or just want to say hello — I read everything.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Channels */}
            <div className="space-y-2">
              {channels.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.id}
                    id={ch.id}
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className="project-card group flex items-center gap-4 p-4"
                  >
                    <span className="icon-box">
                      <Icon size={15} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "#4b5263" }}>
                        {ch.label}
                      </p>
                      <p
                        className="text-xs font-medium truncate transition-colors"
                        style={{ color: "#abb2bf" }}
                      >
                        {ch.value}
                      </p>
                    </div>
                    <ArrowRight
                      size={13}
                      className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
                      style={{ color: "var(--color-accent)" }}
                    />
                  </a>
                );
              })}
            </div>

            {/* Status */}
            <div className="terminal text-xs">
              <div className="terminal-bar">
                <div className="terminal-dot" style={{ background: "#e06c75" }} />
                <div className="terminal-dot" style={{ background: "#e5c07b" }} />
                <div className="terminal-dot" style={{ background: "#98c379" }} />
                <span className="ml-2" style={{ color: "#5c6370" }}>status.json</span>
              </div>
              <div className="terminal-body space-y-1">
                <div><span style={{ color: "#e06c75" }}>&quot;open_to_work&quot;</span><span style={{ color: "#abb2bf" }}>: </span><span style={{ color: "#98c379" }}>true</span></div>
                <div><span style={{ color: "#e06c75" }}>&quot;role&quot;</span><span style={{ color: "#abb2bf" }}>: </span><span style={{ color: "#e5c07b" }}>&quot;senior / lead frontend&quot;</span></div>
                <div><span style={{ color: "#e06c75" }}>&quot;response&quot;</span><span style={{ color: "#abb2bf" }}>: </span><span style={{ color: "#e5c07b" }}>&quot;&lt; 24h&quot;</span></div>
                <div className="flex items-center gap-1 mt-1">
                  <span style={{ color: "var(--color-accent)" }}>❯</span>
                  <span className="cursor-blink" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-3"
          >
            {status === "sent" ? (
              <div
                className="border p-10 flex flex-col items-center justify-center text-center gap-4"
                style={{ borderColor: "rgba(152,195,121,0.2)", background: "rgba(152,195,121,0.04)" }}
              >
                <CheckCircle size={40} style={{ color: "var(--color-green)" }} />
                <h3 className="heading-sm" style={{ color: "#dcdfe4" }}>Message sent.</h3>
                <p className="text-xs" style={{ color: "#5c6370" }}>
                  I&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                className="project-card p-6 space-y-5"
                noValidate
              >
                <p className="comment text-xs">{`// send a message`}</p>

                {[
                  { id: "contact-name", field: "name" as const, label: "name", type: "text", placeholder: "your name", auto: "name" },
                  { id: "contact-email", field: "email" as const, label: "email", type: "email", placeholder: "your@email.com", auto: "email" },
                ].map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      className="block text-xs uppercase tracking-widest mb-2"
                      style={{ color: "#4b5263" }}
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      required
                      autoComplete={f.auto}
                      value={form[f.field]}
                      onChange={onChange(f.field)}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-3 text-sm border bg-transparent outline-none transition-all duration-200"
                      style={{
                        borderColor: "rgba(255,255,255,0.08)",
                        color: "#dcdfe4",
                        fontFamily: "inherit",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-widest mb-2"
                    style={{ color: "#4b5263" }}
                  >
                    message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={onChange("message")}
                    placeholder="what's on your mind?"
                    className="w-full px-4 py-3 text-sm border bg-transparent outline-none transition-all duration-200 resize-none"
                    style={{
                      borderColor: "rgba(255,255,255,0.08)",
                      color: "#dcdfe4",
                      fontFamily: "inherit",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full justify-center"
                >
                  <Send size={13} />
                  {status === "sending" ? "sending..." : "send message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
