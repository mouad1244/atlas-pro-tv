"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;

export function GoogleAnalytics({ measurementId }: { measurementId?: string }) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const syncConsent = () => {
      setAllowed(localStorage.getItem("atlas_analytics_consent") === "granted");
    };

    syncConsent();
    window.addEventListener("storage", syncConsent);
    window.addEventListener("atlas-consent-change", syncConsent);
    return () => {
      window.removeEventListener("storage", syncConsent);
      window.removeEventListener("atlas-consent-change", syncConsent);
    };
  }, []);

  if (!measurementId || !GA_ID_PATTERN.test(measurementId)) {
    return null;
  }

  if (!allowed) return null;

  const configScript =
    "window.dataLayer = window.dataLayer || [];" +
    "window.gtag = window.gtag || function(){dataLayer.push(arguments);};" +
    "gtag('js', new Date());" +
    "gtag('config', '" +
    measurementId +
    "', {anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});";

  return (
    <>
      <Script id="google-consent-default" strategy="afterInteractive">
        {"window.dataLayer=window.dataLayer||[];" +
          "function gtag(){dataLayer.push(arguments);}" +
          "var atlasConsent=null;" +
          "try{atlasConsent=localStorage.getItem('atlas_analytics_consent')}catch(e){}" +
          "gtag('consent','default',{" +
          "analytics_storage:atlasConsent==='granted'?'granted':'denied'," +
          "ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});"}
      </Script>
      <Script
        src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId}
        strategy="lazyOnload"
      />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {configScript}
      </Script>
    </>
  );
}
