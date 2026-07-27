import Script from "next/script";
import { CONSENT_STORAGE_KEY } from "@/lib/analytics/consent";
import { isGaConfigured } from "@/lib/analytics/ga";

/**
 * Define Consent Mode v2 ANTES do gtag.js (beforeInteractive).
 * Se o usuário já aceitou cookies, promove analytics_storage imediatamente.
 */
export function GoogleConsentDefaultScript() {
  if (!isGaConfigured()) return null;

  return (
    <Script id="ga-consent-default" strategy="beforeInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          wait_for_update: 500
        });
        try {
          if (localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'accepted') {
            gtag('consent', 'update', {
              analytics_storage: 'granted',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          }
        } catch (e) {}
      `}
    </Script>
  );
}
