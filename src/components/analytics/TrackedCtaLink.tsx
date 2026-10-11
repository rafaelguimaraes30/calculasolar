"use client";

import { trackEvent, type GaEventParams } from "@/lib/analytics/ga";
import Link from "next/link";
import type { ReactNode } from "react";

interface TrackedCtaLinkProps {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
  params?: GaEventParams;
}

/** Reutiliza o evento `cta_simulator_click` já existente no funil. */
export function TrackedCtaLink({
  href,
  location,
  className,
  children,
  params,
}: TrackedCtaLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() =>
        trackEvent("cta_simulator_click", { location, ...params })
      }
    >
      {children}
    </Link>
  );
}
