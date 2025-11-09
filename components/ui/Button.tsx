'use client'
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
};

export default function Button({ className, variant="primary", size="md", isLoading, children, ...props }: Props) {
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover",
    secondary: "bg-surface border border-border text-text-primary hover:bg-gray-100 dark:hover:bg-[#1F2630]",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-gray-100 dark:hover:bg-[#1F2630]",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-lg",
    md: "px-4 py-2 text-sm rounded-lg",
    lg: "px-5 py-3 text-base rounded-xl",
  };
  return (
    <button
      className={cn("inline-flex items-center justify-center gap-2 transition-smooth", variants[variant], sizes[size], className)}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
