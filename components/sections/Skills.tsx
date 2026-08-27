"use client";

import React, { useState } from "react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import {
  Code,
  Server,
  Cpu,
  Database,
  Shield,
  Layers,
  Check,
} from "lucide-react";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categoryIcons: Record<string, React.ReactNode> = {
    "Programming Languages": <Code className="w-4 h-4 text-emerald-400" />,
    "Backend & API Engineering": <Server className="w-4 h-4 text-emerald-400" />,
    "AI, ML & Computer Vision": <Cpu className="w-4 h-4 text-cyan-400" />,
    "Databases & Storage": <Database className="w-4 h-4 text-emerald-400" />,
    "Cybersecurity & Systems": <Shield className="w-4 h-4 text-emerald-400" />,
    "DevOps, Cloud & Tools": <Layers className="w-4 h-4 text-cyan-400" />,
  };

  const filteredCategories =
    activeCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.title === activeCategory);

  return (
    <section id="skills" className="py-20 bg-black/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="Skills & Tech Stack"
          title="Technical Competencies & Systems Tooling"
          subtitle="Proficiency across backend architecture, machine learning inference pipelines, database design, and systems security."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
              activeCategory === "all"
                ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-950"
                : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200"
            }`}
          >
            All Disciplines ({skillCategories.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(cat.title)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 ${
                activeCategory === cat.title
                  ? "bg-emerald-600 text-white font-bold shadow-md shadow-emerald-950"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-zinc-200"
              }`}
            >
              {categoryIcons[cat.title]}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card
              key={category.title}
              glow
              className="p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center">
                      {categoryIcons[category.title] || (
                        <Code className="w-4 h-4 text-emerald-400" />
                      )}
                    </div>
                    <h3 className="text-base font-bold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {category.skills.length} skills
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed min-h-[32px]">
                  {category.description}
                </p>

                {/* Skills Badges Grid */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-200 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all"
                    >
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-[10px] font-mono text-zinc-500 group-hover:text-emerald-300 transition-colors">
                        ({skill.level})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Skill Highlights Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-900/60 border border-emerald-900/40 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-zinc-100">
              Need deep technical architecture verification?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              You can test and query all skills, project architectures, and experience via the built-in Linux Terminal.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#projects"
              className="text-xs font-mono text-emerald-400 hover:underline"
            >
              Explore Sentinel AI & DeepSea AI →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
