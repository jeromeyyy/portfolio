import React from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { Github, Linkedin, Mail, Phone, Code2, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050806] border-t border-emerald-950/80 text-zinc-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Brand & Role */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-zinc-100 font-mono">
                {profileData.name}
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Software Engineer & Full-Stack Developer specializing in high-throughput backend architectures, real-time AI/computer vision pipelines, and secure software systems.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-zinc-200 tracking-wider uppercase font-mono">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#hero" className="hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-emerald-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="hover:text-emerald-400 transition-colors">
                  Skills Matrix
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-emerald-400 transition-colors">
                  Projects (Sentinel AI & DeepSea AI)
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-emerald-400 transition-colors">
                  Experience & Education
                </Link>
              </li>
              <li>
                <Link href="/#achievements" className="hover:text-emerald-400 transition-colors">
                  Achievements & Awards
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-zinc-200 tracking-wider uppercase font-mono">
              Get in Touch
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{profileData.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profileData.phone}`}
                  className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{profileData.phone}</span>
                </a>
              </li>
              <li className="text-xs text-zinc-500 pt-1">
                📍 {profileData.location}
              </li>
              <li className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-full bg-emerald-950/80 border border-emerald-800/60 text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {profileData.status}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <div>
            © {currentYear} {profileData.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with Next.js 15, TypeScript & Tailwind</span>
            <span>•</span>
            <a
              href={profileData.resumeUrl}
              download="Anto_Jerome_A_Resume.pdf"
              className="text-emerald-400 hover:underline flex items-center gap-1"
            >
              Resume PDF <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
