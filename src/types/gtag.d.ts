type GtagConsentState = "granted" | "denied";

type GtagConsentParams = {
  analytics_storage?: GtagConsentState;
  ad_storage?: GtagConsentState;
  ad_user_data?: GtagConsentState;
  ad_personalization?: GtagConsentState;
  wait_for_update?: number;
};

type GtagCommand = "config" | "event" | "js" | "consent" | "set";

interface Window {
  dataLayer?: unknown[];
  gtag?: (
    command: GtagCommand,
    ...args: Array<string | Date | GtagConsentParams | Record<string, unknown>>
  ) => void;
}
