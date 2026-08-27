import React from "react";
import { experienceData, educationData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Terminal,
  Cpu,
  ArrowRight,
} from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-black/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="Work & Background"
          title="Experience & Education Timeline"
          subtitle="Software development internships, mathematical parsing systems, and technical academic rigor."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (7 cols): Internship Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
              <Briefcase className="w-4 h-4" />
              <span>INDUSTRY EXPERIENCE</span>
            </div>

            {experienceData.map((exp) => (
              <Card key={exp.id} glow className="p-6 sm:p-8 space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="brand" className="font-mono">
                      {exp.type}
                    </Badge>
                    <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-semibold text-emerald-400 font-mono">
                    {exp.company}
                  </div>
                </div>

                {/* Core Responsibilities */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                    Responsibilities & Contributions
                  </h4>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Highlights Box */}
                <div className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800/80 space-y-2">
                  <div className="text-xs font-bold text-zinc-200 font-mono flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                    Engineering Highlights & AST Processing:
                  </div>
                  <ul className="space-y-1 text-xs text-zinc-400">
                    {exp.technicalContributions.map((c, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2 border-t border-zinc-800 text-xs text-emerald-300/90 font-medium">
                    🎯 <strong>Impact:</strong> {exp.impact}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-zinc-400">Technologies:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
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
              </Card>
            ))}
          </div>

          {/* Right Column (5 cols): Education & Coursework */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>ACADEMIC FOUNDATIONS</span>
            </div>

            {educationData.map((edu) => (
              <Card key={edu.institution} className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-emerald-400 font-mono">
                      {edu.degree} — {edu.field}
                    </p>
                  </div>
                  <Badge variant="terminal" size="sm">
                    {edu.grade}
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>

                {edu.highlights && (
                  <div className="space-y-2 pt-2 border-t border-zinc-800/80">
                    <div className="text-xs font-mono text-zinc-400">Key Highlights:</div>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {edu.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 text-sm leading-none">•</span>
                          <span className="leading-tight">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            ))}

            {/* Recruiter Callout */}
            <div className="p-5 rounded-2xl bg-zinc-950/70 border border-emerald-900/50 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Terminal className="w-4 h-4" />
                <span>RECRUITER NOTE</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Anto Jerome A brings a blend of production-oriented full-stack coding, AI/ML video and bioinformatics models, and structured backend testing.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:underline pt-1"
              >
                Schedule an interview or technical review <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
