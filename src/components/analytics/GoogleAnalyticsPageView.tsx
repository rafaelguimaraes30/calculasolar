"use client";

import {
  buildPagePath,
  trackPageView,
} from "@/lib/analytics/ga";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

interface GoogleAnalyticsPageViewProps {
  /** Só rastreia page_view completo quando o consentimento foi aceito. */
  enabled: boolean;
}

/**
 * Complementa o <GoogleAnalytics /> do @next/third-parties nas
 * navegações client-side do App Router (quando Enhanced Measurement
 * não cobrir o history change).
 */
export function GoogleAnalyticsPageView({
  enabled,
}: GoogleAnalyticsPageViewProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);
  const isFirstPath = useRef(true);

  useEffect(() => {
    if (!enabled) {
      lastTrackedPath.current = null;
      isFirstPath.current = true;
      return;
    }

    const pagePath = buildPagePath(pathname, searchParams.toString());

    // A primeira page_view vem do gtag('config') do GoogleAnalytics.
    if (isFirstPath.current) {
      isFirstPath.current = false;
      lastTrackedPath.current = pagePath;
      return;
    }

    if (lastTrackedPath.current === pagePath) return;

    lastTrackedPath.current = pagePath;
    trackPageView(pagePath);
  }, [enabled, pathname, searchParams]);

  return null;
}
