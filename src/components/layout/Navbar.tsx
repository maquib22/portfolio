"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Menu } from "lucide-react";

const navLinks = [
  { href: "/", label: "home" },
  { href: "/work", label: "works" },
  { href: "/about", label: "about-me" },
  { href: "/contact", label: "contacts" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b" : ""
      }`}
      style={{
        background: scrolled ? "rgba(13,13,20,0.92)" : "transparent",
        borderColor: "rgba(255,255,255,0.06)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
      }}
    >
      <nav className="container-main h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold"
          style={{ color: "#dcdfe4" }}
        >
          <span style={{ color: "var(--color-accent)" }}>&lt;</span>
          <span>Aaquib</span>
          <span style={{ color: "#4b5263" }}>/</span>
          <span style={{ color: "var(--color-accent)" }}>&gt;</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="relative px-3 py-1.5 text-sm transition-colors duration-200"
                style={{
                  color: isActive(link.href) ? "var(--color-accent)" : "#5c6370",
                  fontWeight: isActive(link.href) ? "500" : "400",
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.href))
                    (e.currentTarget as HTMLElement).style.color = "#abb2bf";
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.href))
                    (e.currentTarget as HTMLElement).style.color = "#5c6370";
                }}
              >
                <span style={{ color: "var(--color-accent)", marginRight: "1px" }}>#</span>
                {link.label}
              </Link>
            </li>
          ))}
          <li className="ml-4">
            <a
              href="/Md_Aaquib_Asrar_Resume.pdf"
              download
              className="btn-primary flex items-center gap-1.5 text-xs"
            >
              <Download size={13} strokeWidth={2} />
              resume
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 transition-colors"
          style={{ color: "#5c6370" }}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden border-b"
            style={{
              background: "rgba(13,13,20,0.97)",
              borderColor: "rgba(255,255,255,0.06)",
            }}
          >
            <ul className="container-main py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2.5 text-sm"
                    style={{ color: isActive(link.href) ? "var(--color-accent)" : "#abb2bf" }}
                  >
                    <span style={{ color: "var(--color-accent)" }}>#</span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <a
                  href="/Md_Aaquib_Asrar_Resume.pdf"
                  download
                  className="btn-primary inline-flex text-xs"
                  onClick={() => setMenuOpen(false)}
                >
                  <Download size={13} strokeWidth={2} />
                  download resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
