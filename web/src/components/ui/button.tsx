import { ButtonHTMLAttributes, DetailedHTMLProps } from "react";
import clsx from "clsx";

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none min-h-[2.25rem]";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary-600 text-white hover:bg-primary-500 active:bg-primary-700 ring-offset-slate-950 shadow-sm",
  secondary:
    "bg-slate-800/80 text-slate-200 hover:bg-slate-700/80 border border-slate-700/50 ring-offset-slate-950",
  ghost:
    "bg-transparent text-slate-300 hover:bg-slate-800/60 hover:text-slate-100 ring-offset-slate-950"
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-[13px] min-h-[2.25rem]",
  md: "px-5 py-2.5 text-sm min-h-[2.5rem]",
  lg: "px-6 py-3 text-base min-h-[2.75rem]"
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        variant === "ghost" && "btn-ghost",
        variant === "secondary" && "btn-secondary",
        className
      )}
      {...props}
    />
  );
}

