"use client";

import {
  clearStoredConsent,
  getStoredConsent,
  setStoredConsent,
  subscribeConsent,
  type ConsentStatus,
} from "@/lib/analytics/consent";
import {
  GA_MEASUREMENT_ID,
  isGaConfigured,
  updateAnalyticsConsent,
} from "@/lib/analytics/ga";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CookieConsentBanner } from "./CookieConsentBanner";
import { GoogleAnalyticsPageView } from "./GoogleAnalyticsPageView";

interface ConsentContextValue {
  consent: ConsentStatus | null;
  reopenConsentBanner: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error("useConsent must be used within AnalyticsProvider");
  }
  return context;
}

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getStoredConsent,
    () => null,
  );
  const isClient = useIsClient();
  const gaConfigured = isGaConfigured();

  const handleAccept = useCallback(() => {
    setStoredConsent("accepted");
    updateAnalyticsConsent(true);
  }, []);

  const handleReject = useCallback(() => {
    setStoredConsent("rejected");
    updateAnalyticsConsent(false);
  }, []);

  const reopenConsentBanner = useCallback(() => {
    clearStoredConsent();
    updateAnalyticsConsent(false);
  }, []);

  // Mantém Consent Mode alinhado com a preferência persistida após o gtag carregar.
  useEffect(() => {
    if (!gaConfigured || !isClient) return;
    if (consent === "accepted") updateAnalyticsConsent(true);
    if (consent === "rejected") updateAnalyticsConsent(false);
  }, [consent, gaConfigured, isClient]);

  const showBanner = isClient && consent === null;
  const trackingEnabled = consent === "accepted" && gaConfigured;

  return (
    <ConsentContext.Provider value={{ consent, reopenConsentBanner }}>
      {showBanner && (
        <CookieConsentBanner onAccept={handleAccept} onReject={handleReject} />
      )}

      {/*
        Carrega gtag sempre que o ID estiver configurado (Consent Mode).
        Com analytics_storage=denied, o GA envia pings sem cookies — a tag
        fica detectável pelo Google. Storage completo só após "Aceitar".
      */}
      {gaConfigured && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}

      {trackingEnabled && (
        <Suspense fallback={null}>
          <GoogleAnalyticsPageView enabled={trackingEnabled} />
        </Suspense>
      )}

      {children}
    </ConsentContext.Provider>
  );
}
