"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Button = forwardRef(
  (
    {
      className = "",
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center font-semibold
      rounded-btn transition-all duration-200 ease-out
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
    `;

    const variants = {
      primary: `
        bg-navy text-white shadow-sm hover:shadow-md
        hover:bg-navy/90 active:bg-navy
        dark:bg-white dark:text-navy dark:hover:bg-white/90
      `,
      secondary: `
        bg-white text-navy border border-slate-200 shadow-sm
        hover:bg-slate-50 hover:border-slate-300 hover:shadow-md
        active:bg-slate-100 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700
      `,
      outline: `
        bg-transparent text-navy border-2 border-navy
        hover:bg-navy hover:text-white active:bg-navy/90
        dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-navy
      `,
      ghost: `
        bg-transparent text-slate-600 hover:bg-slate-100 hover:text-navy
        active:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white
      `,
      link: `
        bg-transparent text-cyan-strong hover:text-cyan-700 underline-offset-2 hover:underline
        dark:text-cyan dark:hover:text-cyan-300
      `,
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm gap-1.5",
      md: "px-5 py-2.5 text-base gap-2",
      lg: "px-7 py-3.5 text-lg gap-2.5",
      xl: "px-9 py-4 text-xl gap-3",
      icon: "p-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : leftIcon ? (
          <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>
        ) : null}
        {children}
        {!isLoading && rightIcon && (
          <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;