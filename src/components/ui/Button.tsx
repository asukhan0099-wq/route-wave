import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "amber" | "blue" | "navy" | "secondary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  icon,
  ...props
}: ButtonProps) {
  const baseStyles =
    "rw-btn inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg select-none hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-2 min-h-[36px] gap-1.5",
    md: "text-sm px-5 py-2.5 min-h-[44px] gap-2",
    lg: "text-base px-6 py-3 min-h-[48px] gap-2.5 font-semibold",
  }[size];

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-[#0047b7] via-[#1d6fe0] to-[#0047b7] bg-[length:200%_auto] hover:bg-right text-white focus-visible:outline-[#f5b93f] border border-blue-400/50 shadow-[0_10px_28px_rgba(29,111,224,0.45)] hover:shadow-[0_14px_36px_rgba(29,111,224,0.65)]",
    blue:
      "bg-gradient-to-r from-[#0047b7] via-[#1d6fe0] to-[#0047b7] bg-[length:200%_auto] hover:bg-right text-white focus-visible:outline-[#f5b93f] border border-blue-400/50 shadow-[0_10px_28px_rgba(29,111,224,0.45)] hover:shadow-[0_14px_36px_rgba(29,111,224,0.65)]",
    amber:
      "bg-gradient-to-r from-[#c29227] via-[#f5b93f] to-[#c29227] bg-[length:200%_auto] hover:bg-right text-slate-950 font-semibold focus-visible:outline-[#f5b93f] border border-amber-300/60 shadow-[0_10px_28px_rgba(212,162,51,0.4)] hover:shadow-[0_14px_36px_rgba(245,185,63,0.6)]",
    navy:
      "bg-gradient-to-r from-[#0a192f] to-[#12315e] text-white focus-visible:outline-[#f5b93f] border border-blue-400/30 shadow-[0_10px_28px_rgba(0,20,60,0.55)]",
    secondary:
      "bg-white/10 text-slate-100 hover:bg-white/15 focus-visible:outline-[#f5b93f] border border-white/20 backdrop-blur-sm",
    outline:
      "bg-white/5 text-slate-100 hover:bg-white/10 hover:border-amber-300/60 focus-visible:outline-[#f5b93f] border border-white/25 backdrop-blur-sm",
    white:
      "bg-white text-slate-900 hover:bg-amber-50 focus-visible:outline-white border border-transparent shadow-[0_10px_28px_rgba(255,255,255,0.25)]",
  }[variant];

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
        {icon && <span className="shrink-0">{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
}
