import React from "react";
import Link from "next/link";
import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  ExternalLink,
  Github,
  ChevronRight,
  Terminal,
  CheckCircle2,
  Video,
  Dna,
  Zap,
} from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="Featured Engineering"
          title="Flagship Software & AI Systems"
          subtitle="Real-world computer vision monitoring systems and high-throughput biological data processing architectures."
        />

        <div className="space-y-16">
          {projectsData.map((project) => {
            const isSentinel = project.slug === "sentinel-ai";

            return (
              <div
                key={project.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left (7 cols): Main Project Card */}
                <div className="lg:col-span-7 space-y-6">
                  <Card glow className="p-6 sm:p-8 space-y-6">
                    {/* Header: Title & Badges */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="brand" className="font-mono">
                          {isSentinel ? (
                            <Video className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Dna className="w-3.5 h-3.5 text-cyan-400" />
                          )}
                          {project.category}
                        </Badge>
                        <span className="text-xs font-mono text-zinc-500">
                          {isSentinel ? "Multi-Camera Surveillance" : "Bioinformatics Deep Learning"}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold text-emerald-400 font-mono">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Overview & Problem Solved */}
                    <div className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                      <p>{project.description}</p>
                      <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-1">
                        <div className="text-xs font-bold text-zinc-300 font-mono flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-400" />
                          Problem Solved:
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {project.problemSolved}
                        </p>
                      </div>
                    </div>

                    {/* Key Technical Features */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                        Key Features & Capabilities
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                        {project.keyFeatures.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Zone Breakdown (Sentinel AI specific) */}
                    {project.zones && (
                      <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                          Surveillance Threat Detection Zones
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.zones.map((zone) => (
                            <div
                              key={zone.name}
                              className="p-3 rounded-lg bg-zinc-950/60 border border-zinc-800/80 text-xs space-y-1"
                            >
                              <div className="font-bold text-emerald-300">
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
                      </div>
                    )}

                    {/* Technologies Pills */}
                    <div className="space-y-2 pt-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            size="sm"
                            className="font-mono text-[11px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-800/80">
                      <a
                        href={project.github || "https://github.com"}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonVariants({ variant: "secondary", size: "sm" })}
                      >
                        <Github className="w-4 h-4" />
                        <span>View Code</span>
                      </a>
                      <a
                        href={project.demo || "https://github.com"}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonVariants({ variant: "primary", size: "sm" })}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live System Spec</span>
                      </a>
                      <Link
                        href={`/projects#${project.slug}`}
                        className={buttonVariants({
                          variant: "ghost",
                          size: "sm",
                          className: "text-xs text-zinc-400 hover:text-white",
                        })}
                      >
                        <span>Deep-dive Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </Card>
                </div>

                {/* Right (5 cols): Architecture & Pipeline Visualization */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Architecture Visualization Card */}
                  <Card className="p-6 space-y-4 bg-[#08110c]/90 border-[#1d4229]">
                    <div className="flex items-center justify-between pb-3 border-b border-[#17331f]">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[#7dff9a]" />
                        <span className="text-xs font-mono font-bold text-[#7dff9a]">
                          {project.slug}_architecture.sh
                        </span>
                      </div>
                      <Badge variant="terminal" size="sm">
                        PIPELINE
                      </Badge>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {project.architecture.description}
                    </p>

                    {/* Pipeline Steps */}
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                        Execution Dataflow:
                      </div>
                      <div className="space-y-1.5 font-mono text-xs text-[#8ceba2]">
                        {project.architecture.flow.map((step, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded bg-[#06140b] border border-[#13301e] flex items-start gap-2"
                          >
                            <span className="text-[#75cfff] shrink-0">
                              0{idx + 1}.
                            </span>
                            <span className="text-zinc-200 text-[11px] leading-tight">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* ASCII Architecture Diagram Box */}
                    {project.architecture.diagram && (
                      <div className="pt-2">
                        <div className="text-[11px] font-mono text-zinc-400 mb-1">
                          System Topology:
                        </div>
                        <pre className="p-3 rounded-lg bg-black/80 border border-[#17331f] text-[10px] sm:text-[11px] text-[#75cfff] font-mono overflow-x-auto leading-tight">
                          {project.architecture.diagram}
                        </pre>
                      </div>
                    )}

                    {/* Metrics / Key highlights */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#17331f]">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="text-center p-2 rounded bg-[#0b1c11] border border-[#1d4c2b]"
                          >
                            <div className="text-[10px] text-zinc-400 font-mono">
                              {metric.label}
                            </div>
                            <div className="text-xs font-bold text-[#7dff9a] font-mono mt-0.5">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Card>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
