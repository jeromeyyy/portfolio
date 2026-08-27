"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TerminalModal } from "@/components/terminal/TerminalModal";
import {
  ArrowRight,
  FileDown,
  Terminal,
  Github,
  Linkedin,
  Mail,
  Shield,
  Cpu,
  Server,
} from "lucide-react";

export function Hero() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Ambient Grid & Glows */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] bg-gradient-to-b from-emerald-500/15 via-emerald-900/10 to-transparent blur-[100px] rounded-full" />
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-500/10 blur-[90px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1d422915_1px,transparent_1px),linear-gradient(to_bottom,#1d422915_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-xs font-mono shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{profileData.status}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I&apos;m{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  {profileData.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-emerald-400 font-mono tracking-wide">
                Software Engineer & Full-Stack Developer
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 font-mono">
                Backend Systems • AI/ML & Computer Vision • Cybersecurity
              </p>
            </div>

            {/* Bio / Introduction Paragraph */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              I build intelligent, scalable, and high-performance software systems that solve real-world problems. Specialized in robust backend architectures, distributed APIs, and computer vision pipelines.
            </p>

            {/* Quick Skills / Core Pillars Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              <Badge variant="default" className="gap-1.5 py-1 px-3">
                <Server className="w-3.5 h-3.5 text-emerald-400" />
                Java / Python / Node.js
              </Badge>
              <Badge variant="accent" className="gap-1.5 py-1 px-3">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                YOLOv8 & Deep Learning
              </Badge>
              <Badge variant="default" className="gap-1.5 py-1 px-3">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                Network Security & OWASP
              </Badge>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <Link
                href="#projects"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "group",
                })}
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={profileData.resumeUrl}
                download="Anto_Jerome_A_Resume.pdf"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                })}
              >
                <FileDown className="w-4 h-4 text-emerald-400" />
                <span>Download Resume</span>
              </a>

              <Button
                size="lg"
                variant="terminal"
                onClick={() => setTerminalOpen(true)}
              >
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span>&gt;_ Workstation</span>
              </Button>
            </div>

            {/* Social & Contact Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 text-zinc-400 text-sm">
              <span className="font-mono text-xs text-zinc-500">Connect:</span>
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="Send Direct Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Profile Visual & Stats (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            {/* Glow backing */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/30 via-teal-500/20 to-cyan-500/30 blur-2xl animate-pulse-slow" />

              {/* Profile Card / Frame */}
              <div className="relative w-full h-full rounded-3xl p-3 bg-gradient-to-b from-emerald-500/30 via-zinc-800/60 to-zinc-900/90 border border-emerald-500/30 shadow-2xl backdrop-blur-xl flex items-center justify-center overflow-hidden group">
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black/50">
                  <Image
                    src={profileData.avatarUrl}
                    alt={profileData.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 280px, 384px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle terminal-style overlay scanline effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                  {/* Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/75 border border-emerald-500/30 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-zinc-100 font-mono">
                          {profileData.name}
                        </div>
                        <div className="text-[11px] text-emerald-400 font-mono">
                          Backend & AI Engineer
                        </div>
                      </div>
                      <Badge variant="terminal" size="sm">
                        ONLINE
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid under photo */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-6">
              {profileData.stats.slice(0, 2).map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md text-center"
                >
                  <div className="text-xs text-zinc-400 font-mono">{stat.label}</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </section>
  );
}
