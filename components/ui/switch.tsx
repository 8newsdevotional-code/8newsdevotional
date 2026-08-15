"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(({ className, label, ...props }, ref) => (
  <label className={cn("inline-flex cursor-pointer items-center gap-2 text-sm font-medium", className)}>
    <input ref={ref} type="checkbox" className="peer sr-only" {...props} />
    <span className="relative h-6 w-11 rounded-full bg-muted transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-secondary peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-ring" />
    {label ? <span>{label}</span> : null}
  </label>
));
Switch.displayName = "Switch";
