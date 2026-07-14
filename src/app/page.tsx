import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import FeaturedWork from "@/components/sections/FeaturedWork";
import SkillsSnapshot from "@/components/sections/SkillsSnapshot";
import ContactCTA from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Aaquib — Frontend Engineer",
  description:
    "Aaquib (Md Aaquib Asrar) — Frontend Engineer crafting performant, accessible interfaces with React, TypeScript, and Next.js.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <SkillsSnapshot />
      <ContactCTA />
    </>
  );
}
