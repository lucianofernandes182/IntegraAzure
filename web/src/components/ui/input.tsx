import { DetailedHTMLProps, InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

type InputProps = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={clsx(
        "w-full rounded-lg border border-slate-700/60 bg-slate-900/80 px-3 py-2.5 text-[14px] text-slate-100 placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
        className
      )}
      {...props}
    />
  );
});

