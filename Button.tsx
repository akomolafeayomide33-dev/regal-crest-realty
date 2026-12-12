import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "gold"
  | "outline-light"
  | "outline-dark"
  | "subtle";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-white border border-navy hover:bg-navy-deep hover:border-navy-deep",
  gold:
    "bg-gold text-navy-deep border border-gold hover:bg-[#c39d55] hover:border-[#c39d55]",
  "outline-light":
    "bg-transparent text-white border border-white/45 hover:bg-white hover:text-navy hover:border-white",
  "outline-dark":
    "bg-transparent text-navy border border-navy/30 hover:bg-navy hover:text-white hover:border-navy",
  subtle:
    "bg-ivory text-navy border border-navy/12 hover:bg-navy hover:text-white hover:border-navy",
};

const sizeClasses = {
  md: "px-6 py-3 text-[0.82rem] tracking-[0.1em]",
  lg: "px-7 py-3.5 text-[0.85rem] tracking-[0.11em]",
};

export function Button({
  children,
  href,
  external = false,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 font-sans font-medium uppercase transition-all duration-300 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
