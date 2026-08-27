import React from "react";
import { profileData } from "@/data/profile";
import { educationData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Server,
  Cpu,
  ShieldCheck,
  GraduationCap,
  Terminal,
  CheckCircle2,
  Code2,
  Lock,
} from "lucide-react";

export function About() {
  const iconMap: Record<string, React.ReactNode> = {
    Server: <Server className="w-5 h-5 text-emerald-400" />,
    Cpu: <Cpu className="w-5 h-5 text-cyan-400" />,
    ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="About Me"
          title="Engineering Intelligent, Resilient & Scalable Software"
          subtitle="A dedicated problem solver focused on high-performance backend systems, real-time AI computer vision architectures, and cybersecurity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Narrative & Principles (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Terminal className="w-4 h-4" />
                <span>developer_profile.md</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100">
                Hi, I&apos;m Anto. I engineer software systems that operate with precision and purpose.
              </h3>
              <div className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Software Engineer and Full-Stack Developer with deep technical proficiency in <strong>Java</strong>, <strong>SQL</strong>, <strong>Python</strong>, and <strong>RESTful API development</strong>. My engineering work centers on building scalable backend services, real-time computer vision inference systems, and intelligent biological data pipelines.
                </p>
                <p>
                  During my internship at <strong>Smartail Pvt. Ltd.</strong>, I built reusable mathematical AST expression parsers that resolved complex symbolic evaluation regressions in an AI grading platform. In my flagship projects — <strong>Sentinel AI</strong> and <strong>DeepSea AI</strong> — I architected multi-camera RTSP streaming pipelines with YOLOv8 and engineered hybrid CNN + BiLSTM models for genomics.
                </p>
                <p>
                  My foundational interests also encompass <strong>cybersecurity</strong> (OWASP Top 10, Network Security, Burp Suite), <strong>computer networks</strong>, and rigorous <strong>Data Structures & Algorithms</strong>.
                </p>
              </div>

              {/* Core Engineering Pillars */}
              <div className="pt-4 border-t border-zinc-800/80">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-mono mb-3">
                  Core Engineering Focus
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800 text-xs space-y-1">
                    <div className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5 text-emerald-400" />
                      Backend APIs
                    </div>
                    <div className="text-zinc-400 text-[11px]">
                      REST, FastAPI, Node.js, WebSockets, DB Systems
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800 text-xs space-y-1">
                    <div className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      AI & Vision
                    </div>
                    <div className="text-zinc-400 text-[11px]">
                      YOLOv8, OpenCV, CNN, BiLSTM, RTSP Streams
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-zinc-950/60 border border-zinc-800 text-xs space-y-1">
                    <div className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      Security
                    </div>
                    <div className="text-zinc-400 text-[11px]">
                      OWASP, Network Protocols, Linux, Testing
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Focus Areas Detail Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {profileData.focusAreas.map((area) => (
                <Card
                  key={area.title}
                  className="p-4 hover:border-emerald-500/40 transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center mb-3">
                    {iconMap[area.icon] || <Code2 className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <h4 className="text-sm font-bold text-zinc-200">{area.title}</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {area.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Right: Education & Credentials Snapshot (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Education Card */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-100">Academic Background</h3>
                  <p className="text-xs text-zinc-400 font-mono">Formal Education & Degree</p>
                </div>
              </div>

              <div className="space-y-6">
                {educationData.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={`space-y-2 ${
                      idx !== 0 ? "pt-4 border-t border-zinc-800/60" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-zinc-200">
                          {edu.institution}
                        </h4>
                        <p className="text-xs text-emerald-400 font-medium">
                          {edu.degree} — {edu.field}
                        </p>
                      </div>
                      <Badge variant="terminal" size="sm">
                        {edu.grade}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                      <span>{edu.location}</span>
                      <span>{edu.period}</span>
                    </div>
                    {edu.highlights && (
                      <ul className="space-y-1 pt-1 text-xs text-zinc-400">
                        {edu.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/80 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Contact / Location snapshot */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-zinc-900/60 to-zinc-950/80 border border-emerald-900/40 space-y-3">
              <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                Location & Availability
              </div>
              <div className="text-sm text-zinc-200 font-medium flex items-center gap-2">
                <span>📍 Chennai, Tamil Nadu, India</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Available for Software Engineering, Full-Stack Developer, and Backend/AI roles. Ready to deliver scalable architectures from day one.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
