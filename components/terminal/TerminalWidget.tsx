"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { executeCommand, TerminalOutputLine } from "./terminalCommands";
import { profileData } from "@/data/profile";
import { Terminal as TerminalIcon, Maximize2, Minimize2, X, Download } from "lucide-react";

interface TerminalWidgetProps {
  initialCommand?: string;
  isModal?: boolean;
  onClose?: () => void;
}

export function TerminalWidget({
  initialCommand,
  isModal = false,
  onClose,
}: TerminalWidgetProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cwd, setCwd] = useState(`~/${profileData.username}`);
  const [isMaximized, setIsMaximized] = useState(false);
  const [outputLines, setOutputLines] = useState<TerminalOutputLine[]>([
    {
      id: "boot-1",
      type: "boot",
      text: `Ubuntu 24.04 LTS (${profileData.username}@portfolio workstation)`,
    },
    {
      id: "boot-2",
      type: "info",
      text: "Type 'help' or 'guide' for available commands. Try 'neofetch' or 'projects'.",
    },
  ]);

  const outputEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [outputLines]);

  const handleRun = useCallback(
    (cmdText: string) => {
      const trimmed = cmdText.trim();
      if (!trimmed) return;

      if (trimmed.toLowerCase() === "clear") {
        setOutputLines([]);
        return;
      }

      const commandLine: TerminalOutputLine = {
        id: Math.random().toString(36).substring(2, 9),
        type: "command",
        text: `${profileData.username}@portfolio:${cwd}$ ${trimmed}`,
      };

      const res = executeCommand(trimmed, cwd);
      if (res.newCwd) setCwd(res.newCwd);

      setOutputLines((prev) => [...prev, commandLine, ...res.lines]);
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      setInput("");
    },
    [cwd]
  );

  useEffect(() => {
    if (initialCommand) {
      handleRun(initialCommand);
    }
  }, [initialCommand, handleRun]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleRun(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] || "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (history.length === 0 || historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx] || "");
      }
    }
  };

  const quickCommands = ["guide", "neofetch", "projects", "skills", "experience", "achievements", "clear"];

  return (
    <div
      className={`flex flex-col bg-[#050806] border border-[#1d4229] rounded-xl overflow-hidden font-mono shadow-2xl transition-all ${
        isMaximized
          ? "fixed inset-4 z-50 rounded-2xl"
          : isModal
          ? "w-full max-w-4xl h-[600px]"
          : "w-full h-[450px]"
      }`}
    >
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#08130d] border-b border-[#17331f] text-xs text-[#9eb6a2] select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-[#f87878] hover:opacity-80 cursor-pointer inline-block"
            />
            <span
              onClick={() => setIsMaximized(!isMaximized)}
              className="w-3 h-3 rounded-full bg-[#f2c96e] hover:opacity-80 cursor-pointer inline-block"
            />
            <span
              onClick={() => setIsMaximized(!isMaximized)}
              className="w-3 h-3 rounded-full bg-[#7edc8b] hover:opacity-80 cursor-pointer inline-block"
            />
          </div>
          <span className="ml-2 flex items-center gap-1.5 text-[#7dff9a] font-semibold">
            <TerminalIcon className="w-3.5 h-3.5" />
            {profileData.username}@portfolio: {cwd}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick chip buttons */}
          <div className="hidden sm:flex items-center gap-1">
            {quickCommands.slice(0, 4).map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleRun(cmd)}
                className="px-2 py-0.5 text-[10px] bg-[#0c2415] hover:bg-[#153f24] text-[#8ceba2] border border-[#1d4c2b] rounded transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="p-1 hover:text-[#7dff9a] transition-colors"
            title={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 hover:text-[#f87878] transition-colors"
              title="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div
        className="flex-1 p-4 overflow-y-auto text-xs sm:text-sm text-[#b8c9bb] space-y-1 scrollbar-thin scrollbar-thumb-[#1d4229] scrollbar-track-[#050806]"
        onClick={() => inputRef.current?.focus()}
      >
        {outputLines.map((line) => {
          if (line.type === "command") {
            return (
              <div key={line.id} className="text-[#88a992] pt-1">
                {line.text}
              </div>
            );
          }
          if (line.type === "error") {
            return (
              <div key={line.id} className="text-[#ff9494]">
                {line.text}
              </div>
            );
          }
          if (line.type === "success") {
            return (
              <div key={line.id} className="text-[#7dff9a] font-semibold">
                {line.text}
              </div>
            );
          }
          if (line.type === "info") {
            return (
              <div key={line.id} className="text-[#ffe28a]">
                {line.text}
              </div>
            );
          }
          if (line.type === "ascii") {
            return (
              <pre
                key={line.id}
                className="text-[#75cfff] leading-tight font-mono whitespace-pre-wrap"
              >
                {line.text}
              </pre>
            );
          }
          return (
            <div key={line.id} className="whitespace-pre-wrap leading-relaxed">
              {line.text}
            </div>
          );
        })}

        {/* Prompt Input Line */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[#7dff9a] whitespace-nowrap">
            {profileData.username}@portfolio:<span className="text-[#75cfff]">{cwd}</span>$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-[#e0f4e3] caret-[#7dff9a] font-mono text-xs sm:text-sm"
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
        </div>
        <div ref={outputEndRef} />
      </div>

      {/* Terminal Footer Bar */}
      <div className="px-4 py-1.5 bg-[#08130d] border-t border-[#17331f] flex items-center justify-between text-[11px] text-[#5f8368]">
        <div className="flex items-center gap-3">
          <span>● Status: ONLINE</span>
          <span>UTF-8</span>
          <span className="hidden sm:inline">Node/Next.js Runtime</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[#8ceba2]/80">
            Press &apos;help&apos; for commands
          </span>
          <a
            href={profileData.resumeUrl}
            download="Anto_Jerome_A_Resume.pdf"
            className="flex items-center gap-1 text-[#7dff9a] hover:underline"
          >
            <Download className="w-3 h-3" />
            Resume
          </a>
        </div>
      </div>
    </div>
  );
}
