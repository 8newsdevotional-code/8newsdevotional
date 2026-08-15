"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  const [failed, setFailed] = React.useState(false);

  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label={`${siteConfig.name} Home`}>
      {!failed ? (
        <Image
          src={siteConfig.logoPath}
          alt={siteConfig.name}
          width={148}
          height={52}
          priority
          className="h-12 w-auto object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="flex h-12 items-center font-display text-xl font-black text-foreground">
          {siteConfig.name}
        </span>
      )}
    </Link>
  );
}
