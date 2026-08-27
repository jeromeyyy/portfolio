import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "brand" | "outline" | "accent" | "terminal";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "bg-emerald-950/60 text-emerald-300 border-emerald-800/60 hover:bg-emerald-900/50",
    brand:
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:border-emerald-400/50",
    outline:
      "bg-zinc-900/80 text-zinc-300 border-zinc-700/60 hover:border-zinc-500",
    accent:
      "bg-cyan-950/60 text-cyan-300 border-cyan-800/60 hover:bg-cyan-900/50",
    terminal:
      "bg-[#0a1b10] text-[#7dff9a] border-[#1d4229] font-mono text-xs",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs sm:text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-medium transition-colors shadow-sm",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
