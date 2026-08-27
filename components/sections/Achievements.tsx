import React from "react";
import { achievementsData, certificationsData } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Trophy,
  Award,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Medal,
} from "lucide-react";

export function Achievements() {
  const iconMap: Record<string, React.ReactNode> = {
    Trophy: <Trophy className="w-5 h-5 text-amber-400" />,
    MapPin: <MapPin className="w-5 h-5 text-cyan-400" />,
    Award: <Award className="w-5 h-5 text-emerald-400" />,
  };

  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badgeText="Honors & Credentials"
          title="Achievements, Competitions & Certifications"
          subtitle="Recognition across hackathons, spatial technology innovation, startup validation, and systems security."
        />

        <div className="space-y-12">
          {/* Hackathons & Competitions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievementsData.map((item) => (
              <Card
                key={item.id}
                glow
                className="p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                      {iconMap[item.iconName] || (
                        <Medal className="w-5 h-5 text-emerald-400" />
                      )}
                    </div>
                    <Badge variant="terminal" size="sm">
                      {item.badge}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <div className="text-xs font-mono text-emerald-400">
                    {item.issuer} • {item.year}
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Certifications Section */}
          <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md space-y-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <h3 className="text-lg font-bold text-white">
                  Verified Technical Certifications
                </h3>
                <p className="text-xs text-zinc-400 font-mono">
                  Industry & Academic Foundations
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {certificationsData.map((cert) => (
                <div
                  key={cert.name}
                  className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-emerald-500/40 transition-all space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      {cert.issuer}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h4 className="text-sm font-bold text-zinc-100">{cert.name}</h4>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {cert.topic}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
