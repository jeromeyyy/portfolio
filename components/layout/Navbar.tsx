"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { buttonVariants } from "@/components/ui/Button";
import { TerminalModal } from "@/components/terminal/TerminalModal";
import {
  Terminal,
  Menu,
  X,
  FileDown,
  Code2,
} from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/#hero" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Achievements", href: "/#achievements" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#080b09]/85 backdrop-blur-md border-b border-emerald-900/30 py-3 shadow-lg shadow-black/40"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:border-emerald-400 group-hover:shadow-[0_0_12px_rgba(125,255,154,0.3)] transition-all">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-wider text-zinc-100 group-hover:text-emerald-400 transition-colors uppercase font-mono">
                {profileData.name}
              </span>
              <span className="text-[10px] text-zinc-400 font-mono tracking-tight">
                Software Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-zinc-900/70 border border-zinc-800/80 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-3.5 py-1 text-xs font-medium text-zinc-300 hover:text-emerald-400 hover:bg-emerald-950/30 rounded-full transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action Buttons: Terminal & Resume */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setTerminalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono bg-[#09180e] hover:bg-[#12301c] text-[#7dff9a] border border-[#1d4229] hover:border-[#7dff9a]/50 rounded-lg shadow-sm transition-all"
              title="Launch Linux Workstation Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>&gt;_ Terminal</span>
            </button>

            <a
              href={profileData.resumeUrl}
              download="Anto_Jerome_A_Resume.pdf"
              className={buttonVariants({
                variant: "primary",
                size: "sm",
                className: "text-xs",
              })}
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setTerminalOpen(true)}
              className="p-2 text-[#7dff9a] bg-[#09180e] border border-[#1d4229] rounded-lg"
              title="Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-300 hover:text-white bg-zinc-900/80 border border-zinc-800 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0f0c] border-b border-emerald-900/40 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-emerald-400 hover:bg-emerald-950/40 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-zinc-800 flex flex-col gap-2">
              <a
                href={profileData.resumeUrl}
                download="Anto_Jerome_A_Resume.pdf"
                className={buttonVariants({
                  variant: "primary",
                  className: "w-full justify-center text-xs",
                })}
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Interactive Linux Terminal Modal */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </>
  );
}
