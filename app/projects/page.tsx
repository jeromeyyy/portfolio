import React from "react";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  ArrowLeft,
  Github,
  Video,
  Dna,
  Zap,
  CheckCircle2,
  Terminal,
} from "lucide-react";

export const metadata = {
  title: "Projects | Anto Jerome A - Software Engineer",
  description:
    "Explore Sentinel AI (surveillance system) and DeepSea AI (eDNA analysis platform) architectures and technical specifications.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Overview</span>
        </Link>
      </div>

      <SectionHeading
        badgeText="Deep-Dive Specifications"
        title="Software Engineering & AI Projects"
        subtitle="Complete technical architecture, pipeline dataflows, and implementation details for flagship systems."
      />

      <div className="space-y-16 mt-12">
        {projectsData.map((project) => {
          const isSentinel = project.slug === "sentinel-ai";

          return (
            <div
              key={project.slug}
              id={project.slug}
              className="scroll-mt-28 space-y-8"
            >
              {/* Project Title Header */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 backdrop-blur-md space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge variant="brand" className="font-mono">
                    {isSentinel ? (
                      <Video className="w-3.5 h-3.5" />
                    ) : (
                      <Dna className="w-3.5 h-3.5" />
                    )}
                    {project.category}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github || "https://github.com"}
                      target="_blank"
                      rel="noreferrer"
                      className={buttonVariants({ variant: "secondary", size: "sm" })}
                    >
                      <Github className="w-4 h-4" />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg font-semibold text-emerald-400 font-mono">
                  {project.subtitle}
                </p>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-4xl">
                  {project.description}
                </p>

                {/* Problem Solved Callout */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1">
                  <div className="text-xs font-bold text-zinc-300 font-mono flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Problem Solved:
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>
              </div>

              {/* Architecture & Pipeline Deep-Dive */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Architecture Diagram (7 cols) */}
                <div className="lg:col-span-7">
                  <Card className="p-6 sm:p-8 space-y-4 bg-[#08110c]/90 border-[#1d4229]">
                    <div className="flex items-center justify-between pb-3 border-b border-[#17331f]">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[#7dff9a]" />
                        <span className="text-xs font-mono font-bold text-[#7dff9a]">
                          System Topology Diagram
                        </span>
                      </div>
                      <Badge variant="terminal" size="sm">
                        TOPOLOGY
                      </Badge>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {project.architecture.description}
                    </p>

                    {project.architecture.diagram && (
                      <pre className="p-4 rounded-xl bg-black/90 border border-[#17331f] text-xs sm:text-sm text-[#75cfff] font-mono overflow-x-auto leading-relaxed">
                        {project.architecture.diagram}
                      </pre>
                    )}

                    {/* Step by step flow */}
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                        Data Pipeline Execution Stages:
                      </div>
                      <div className="space-y-2">
                        {project.architecture.flow.map((stage, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-lg bg-[#06140b] border border-[#13301e] flex items-start gap-2.5 font-mono text-xs"
                          >
                            <span className="text-[#7dff9a] font-bold">
                              Stage {idx + 1}:
                            </span>
                            <span className="text-zinc-200">{stage}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Features & Tech Stack (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Features Card */}
                  <Card className="p-6 space-y-4">
                    <h3 className="text-sm font-bold text-zinc-200 uppercase font-mono tracking-wider">
                      Technical Capabilities
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                      {project.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  {/* Zones if present */}
                  {project.zones && (
                    <Card className="p-6 space-y-3">
                      <h3 className="text-sm font-bold text-zinc-200 uppercase font-mono tracking-wider">
                        Zone Classifiers
                      </h3>
                      <div className="space-y-2">
                        {project.zones.map((zone) => (
                          <div
                            key={zone.name}
                            className="p-3 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs space-y-1"
                          >
                            <div className="font-bold text-emerald-400">
                              {zone.name}
                            </div>
                            <div className="text-zinc-400 text-[11px]">
                              {zone.detects}
                            </div>
                            <div className="text-zinc-500 text-[10px] font-mono">
                              Classes: {zone.classes}
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )}

                  {/* Tech stack badge list */}
                  <Card className="p-6 space-y-3">
                    <h3 className="text-sm font-bold text-zinc-200 uppercase font-mono tracking-wider">
                      Complete Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          size="sm"
                          className="font-mono text-xs"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
