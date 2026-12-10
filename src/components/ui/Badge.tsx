import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-2 py-0.5 font-mono text-[11px] font-medium transition-colors duration-200",
  {
    variants: {
      variant: {
        default:
          "border-bone bg-bone text-graphite hover:bg-sodium hover:border-sodium",
        secondary:
          "border-line bg-panel text-bone/85",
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
