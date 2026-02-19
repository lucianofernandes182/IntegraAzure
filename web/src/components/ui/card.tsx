import { HTMLAttributes } from "react";
import clsx from "clsx";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl border border-slate-800/60 bg-slate-900/60 backdrop-blur-sm p-4 shadow-card transition-all duration-200 hover:border-slate-700/60 hover:shadow-card-hover hover:bg-slate-900/80",
        className
      )}
      {...props}
    />
  );
}

