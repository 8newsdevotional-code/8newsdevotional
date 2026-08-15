"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TabsProps {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  defaultTab?: string;
  className?: string;
}

export function Tabs({ tabs, defaultTab, className }: TabsProps) {
  const [active, setActive] = React.useState(defaultTab ?? tabs[0]?.id);
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2 border-b pb-2" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-semibold transition-colors",
              active === tab.id ? "bg-secondary text-secondary-foreground" : "hover:bg-muted"
            )}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pt-4">{tabs.find((tab) => tab.id === active)?.content}</div>
    </div>
  );
}
