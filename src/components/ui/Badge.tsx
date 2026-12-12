import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] font-medium uppercase transition-colors duration-200",
  {
    variants: {
      variant: {
        default:
          "border-chip bg-chip text-paper hover:border-[#262626] hover:bg-[#262626]",
        secondary:
          "border-transparent bg-chip text-paper/70",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-line text-bone",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
