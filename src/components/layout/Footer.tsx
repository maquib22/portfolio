import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { href: "/work", label: "#works" },
    { href: "/about", label: "#about-me" },
    { href: "/resume", label: "#resume" },
    { href: "/contact", label: "#contacts" },
  ];

  const socialLinks = [
    { href: "https://www.linkedin.com/in/maquib22/", label: "linkedin" },
    { href: "https://github.com/maquib22", label: "github" },
  ];

  return (
    <footer
      className="border-t py-10"
      style={{ borderColor: "rgba(255,255,255,0.06)", background: "#0a0a10" }}
    >
      <div className="container-main">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-sm font-semibold"
              style={{ color: "#dcdfe4" }}
            >
              <span style={{ color: "var(--color-accent)" }}>&lt;</span>
              Aaquib
              <span style={{ color: "#4b5263" }}>/</span>
              <span style={{ color: "var(--color-accent)" }}>&gt;</span>
            </Link>
            <p className="text-xs mt-1.5" style={{ color: "#4b5263" }}>
              {`// built with Next.js · Tailwind · Framer Motion`}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs transition-colors duration-200 hover:text-purple-400"
                style={{ color: "#5c6370" }}
              >
                {link.label}
              </Link>
            ))}
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs inline-flex items-center gap-0.5 transition-colors duration-200 hover:text-purple-400"
                style={{ color: "#5c6370" }}
              >
                {link.label}
                <ArrowUpRight size={10} />
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-6 pt-5 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
          style={{ borderColor: "rgba(255,255,255,0.04)" }}
        >
          <p className="text-xs" style={{ color: "#4b5263" }}>
            © {year} Md Aaquib Asrar. All rights reserved.
          </p>
          <p className="comment text-xs">
            {`// designed & coded by yours truly`}
          </p>
        </div>
      </div>
    </footer>
  );
}
