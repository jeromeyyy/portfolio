import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonVariantProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "terminal";
  size?: "sm" | "md" | "lg";
}

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: ButtonVariantProps & { className?: string } = {}) {
  const variants = {
    primary:
      "bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-950/40 hover:shadow-emerald-900/50 border border-emerald-500/50",
    secondary:
      "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 font-medium",
    outline:
      "bg-transparent hover:bg-emerald-950/40 text-emerald-300 border border-emerald-500/40 hover:border-emerald-400 font-medium",
    ghost:
      "bg-transparent hover:bg-zinc-800/80 text-zinc-300 hover:text-white border border-transparent",
    terminal:
      "bg-[#09180e] hover:bg-[#12301c] text-[#7dff9a] border border-[#1d4229] font-mono hover:border-[#7dff9a]/60 shadow-md",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs rounded-md",
    md: "px-4 py-2 text-sm rounded-lg",
    lg: "px-6 py-3 text-base rounded-xl font-semibold",
  };

  return cn(
    "inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className
  );
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={buttonVariants({ variant, size, className })}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
