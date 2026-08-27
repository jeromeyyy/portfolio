import React from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { TerminalWidget } from "@/components/terminal/TerminalWidget";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Achievements />

      {/* Embedded Terminal Playground Section */}
      <section className="py-20 relative bg-black/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badgeText="Developer Shell"
            title="Interactive Workstation Terminal"
            subtitle="Explore files, run system simulations, or download verified assets using the interactive Linux terminal emulator."
            align="center"
          />

          <div className="mt-8">
            <TerminalWidget initialCommand="guide" />
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
}
