/**
 * Measurement ID público do GA4 (aparece no bundle do navegador).
 * Fallback quando NEXT_PUBLIC_GA_MEASUREMENT_ID não estiver definida (ex.: Hobby sem env).
 */
const DEFAULT_GA_MEASUREMENT_ID = "G-8GNZ4NKKCC";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || DEFAULT_GA_MEASUREMENT_ID;

/** Valida ID de medição GA4 (formato G-XXXXXXXX). */
export function isGaConfigured(): boolean {
  return /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID);
}

const DENIED_CONSENT = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

const GRANTED_ANALYTICS_CONSENT = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
} as const;

function canUseGtag(): boolean {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

/** Atualiza Consent Mode v2 após escolha do usuário. */
export function updateAnalyticsConsent(granted: boolean): void {
  if (!canUseGtag()) return;
  window.gtag!(
    "consent",
    "update",
    granted ? GRANTED_ANALYTICS_CONSENT : DENIED_CONSENT,
  );
}

/**
 * Page view em navegações do App Router (pushState).
 * A visualização inicial é enviada pelo <GoogleAnalytics /> (gtag config).
 */
export function trackPageView(pagePath: string): void {
  if (!isGaConfigured() || !canUseGtag()) return;

  window.gtag!("event", "page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function buildPagePath(pathname: string, search: string): string {
  return search ? `${pathname}?${search}` : pathname;
}
