import {
  DetailedHTMLProps,
  SelectHTMLAttributes,
  forwardRef,
  ReactNode
} from "react";
import clsx from "clsx";

type NativeSelectProps = DetailedHTMLProps<
  SelectHTMLAttributes<HTMLSelectElement>,
  HTMLSelectElement
>;

type SelectProps = NativeSelectProps & {
  leftIcon?: ReactNode;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ className, leftIcon, ...props }, ref) {
    return (
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
            {leftIcon}
          </span>
        )}
        <select
          ref={ref}
          className={clsx(
            "w-full appearance-none rounded-lg border border-slate-700/60 bg-slate-900/80 pr-8 text-sm text-slate-100 outline-none transition-all duration-200 hover:border-slate-600 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20",
            leftIcon ? "pl-9 py-2" : "px-3 py-2",
            className
          )}
          {...props}
        />
        <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-500">
          ▾
        </span>
      </div>
    );
  }
);

