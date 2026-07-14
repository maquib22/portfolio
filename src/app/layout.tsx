import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Aaquib — Frontend Engineer",
    template: "%s | Aaquib",
  },
  description:
    "Aaquib (Md Aaquib Asrar) — Frontend Engineer with 5+ years crafting fast, accessible interfaces with React, TypeScript, Next.js, Angular, and Vue.",
  keywords: ["Frontend Engineer", "React", "TypeScript", "Next.js", "Angular", "Md Aaquib Asrar"],
  authors: [{ name: "Md Aaquib Asrar" }],
  creator: "Md Aaquib Asrar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aquib.in",
    siteName: "Aaquib",
    title: "Aaquib — Frontend Engineer",
    description: "Frontend Engineer with 5+ years crafting fast, accessible interfaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaquib — Frontend Engineer",
    description: "Frontend Engineer with 5+ years crafting fast, accessible interfaces.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${firaCode.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased" style={{ background: "#0d0d14" }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
