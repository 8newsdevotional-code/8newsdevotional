"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import * as React from "react";
import { allNavigation } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/brand-logo";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </Button>
      {open ? (
        <div className="fixed inset-0 z-[80] bg-background/95 backdrop-blur">
          <div className="container flex h-16 items-center justify-between">
            <BrandLogo />
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="container grid max-h-[calc(100vh-4rem)] gap-1 overflow-y-auto py-4" aria-label="Mobile navigation">
            {allNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-border/70 bg-card px-4 py-3 font-semibold"
                onClick={() => setOpen(false)}
              >
                <span>{item.title}</span>
                <span className="ml-2 text-xs text-muted-foreground">{item.titleEn}</span>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
