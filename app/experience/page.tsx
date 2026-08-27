import React from "react";
import Link from "next/link";
import { experienceData, educationData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Cpu,
  FileDown,
} from "lucide-react";
import { profileData } from "@/data/profile";

export const metadata = {
  title: "Experience & Education | Anto Jerome A",
  description:
    "Software engineering internship at Smartail Pvt. Ltd., AST expression parser implementation, and academic credentials.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Overview</span>
        </Link>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <SectionHeading
          badgeText="Career History"
          title="Work Experience & Education"
          subtitle="Software engineering internships, mathematical tokenization systems, and academic foundations."
        />
        <div className="shrink-0">
          <a
            href={profileData.resumeUrl}
            download="Anto_Jerome_A_Resume.pdf"
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            <FileDown className="w-4 h-4" />
            <span>Download Official Resume</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
        {/* Left Column (7 cols): Internship */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
            <Briefcase className="w-4 h-4" />
            <span>INDUSTRY WORK HISTORY</span>
          </div>

          {experienceData.map((exp) => (
            <Card key={exp.id} glow className="p-6 sm:p-8 space-y-6">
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

                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {exp.role}
                </h2>
                <div className="text-base font-semibold text-emerald-400 font-mono">
                  {exp.company}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* AST Highlight */}
              <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-2">
                <div className="text-xs font-bold text-zinc-200 font-mono flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  Engineering Accomplishments:
                </div>
                <ul className="space-y-1 text-xs text-zinc-400">
                  {exp.technicalContributions.map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-zinc-800 text-xs text-emerald-300 font-medium">
                  🎯 <strong>Impact:</strong> {exp.impact}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono text-zinc-400">Technologies Used:</div>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      size="sm"
                      className="font-mono text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Right Column (5 cols): Education */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>DEGREES & ACADEMICS</span>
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
                  <div className="text-xs font-mono text-zinc-400">Highlights:</div>
                  <ul className="space-y-1.5 text-xs text-zinc-300">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
