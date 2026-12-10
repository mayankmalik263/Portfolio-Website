import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "h-11 py-2 file:border-0 file:bg-transparent file:text-sm file:font-medium surface-panel flex w-full border border-line bg-panel/70 px-3 text-base text-bone transition-colors duration-200 ios-prevent-zoom placeholder:text-hud/70 hover:border-bone/50 focus-visible:border-sodium focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-rose-400",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
