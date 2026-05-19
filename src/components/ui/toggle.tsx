"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════════════════════════════════
   Toggle / Switch Component

   UX Rationale:
   - Clear on/off states with color differentiation
   - Smooth animation provides tactile feedback
   - Large touch target for mobile usability
   - Accessible with proper labeling support
   ═══════════════════════════════════════════════════════════════════════════ */

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  size?: "sm" | "md";
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ className, size = "md", ...props }, ref) => {
    return (
      <label
        className={cn(
          "relative inline-flex cursor-pointer items-center",
          props.disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <input
          type="checkbox"
          ref={ref}
          className="peer sr-only"
          {...props}
        />
        <div
          className={cn(
            "rounded-full bg-muted transition-colors duration-200",
            "peer-checked:bg-primary",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2",
            {
              "h-5 w-9": size === "sm",
              "h-6 w-11": size === "md",
            }
          )}
        >
          <div
            className={cn(
              "absolute rounded-full bg-white shadow-sm transition-transform duration-200",
              "peer-checked:translate-x-full",
              {
                "top-0.5 left-0.5 h-4 w-4 peer-checked:translate-x-4": size === "sm",
                "top-0.5 left-0.5 h-5 w-5 peer-checked:translate-x-5": size === "md",
              }
            )}
          />
        </div>
      </label>
    );
  }
);
Toggle.displayName = "Toggle";

export { Toggle };

