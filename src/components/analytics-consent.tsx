"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "atlas_analytics_consent";
type ConsentChoice = "granted" | "denied";

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("atlas-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("atlas-consent-change", callback);
  };
}

function getConsentSnapshot() {
  return localStorage.getItem(STORAGE_KEY) as ConsentChoice | null;
}

function getServerConsentSnapshot() {
  return null;
}

function useConsentChoice() {
  return useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
}

function saveConsentChoice(choice: ConsentChoice) {
  localStorage.setItem(STORAGE_KEY, choice);
  updateGoogleConsent(choice);
  if (choice === "granted") {
    sendPageView();
  }
  window.dispatchEvent(new Event("atlas-consent-change"));
}

function updateGoogleConsent(choice: ConsentChoice) {
  window.gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

function sendPageView() {
  window.gtag?.("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
    page_path: window.location.pathname + window.location.search,
  });
}

export function AnalyticsConsent({ enabled }: { enabled: boolean }) {
  const choice = useConsentChoice();
  const visible = choice === null;

  if (!enabled || !visible) return null;

  const saveChoice = (choice: ConsentChoice) => {
    saveConsentChoice(choice);
  };

  return (
    <aside
      aria-label="Préférences de mesure d’audience"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-3xl rounded-2xl border border-white/12 bg-ink/95 p-4 shadow-2xl backdrop-blur-xl sm:flex sm:items-center sm:gap-5 sm:p-5"
    >
      <div className="flex-1">
        <p className="text-sm font-semibold text-white">Votre confidentialité</p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-white/55">
          Nous utilisons Google Analytics uniquement avec votre accord pour améliorer le site.
          Les cookies publicitaires restent désactivés.{" "}
          <Link href="/politique-de-confidentialite" className="text-primary-light hover:text-white">
            En savoir plus
          </Link>
        </p>
      </div>
      <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => saveChoice("denied")}
          className="rounded-full border border-white/15 px-4 py-2 text-[12.5px] font-semibold text-white/70 transition hover:bg-white/5 hover:text-white"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => saveChoice("granted")}
          className="rounded-full bg-primary px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-primary-light"
        >
          Accepter
        </button>
      </div>
    </aside>
  );
}

export function AnalyticsEvents({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;

    const onClick = (event: MouseEvent) => {
      if (localStorage.getItem(STORAGE_KEY) !== "granted") return;
      const link = (event.target as Element | null)?.closest("a");
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      const analyticsEvent = link.getAttribute("data-analytics-event");
      const pagePath = window.location.pathname + window.location.search;

      if (analyticsEvent === "begin_checkout") {
        const value = Number(link.getAttribute("data-plan-price"));
        window.gtag?.("event", "begin_checkout", {
          currency: "EUR",
          value: Number.isFinite(value) ? value : undefined,
          method: "whatsapp",
          page_path: pagePath,
          items: [
            {
              item_id: link.getAttribute("data-plan-id"),
              item_name: link.getAttribute("data-plan-name"),
              price: Number.isFinite(value) ? value : undefined,
              quantity: 1,
            },
          ],
        });
      }

      if (href.includes("wa.me")) {
        const linkText = link.textContent?.trim().slice(0, 80) ?? "";
        window.gtag?.("event", "generate_lead", {
          method: "whatsapp",
          link_text: linkText,
          link_url: href,
          page_path: pagePath,
        });
        if (/essai|tester|test/i.test(linkText)) {
          window.gtag?.("event", "trial_request", {
            method: "whatsapp",
            page_path: pagePath,
          });
        }
      } else if (link.hasAttribute("download")) {
        window.gtag?.("event", "file_download", {
          file_name: href.split("/").pop(),
          link_text: link.textContent?.trim().slice(0, 80),
          link_url: href,
          page_path: pagePath,
        });
      } else if (href.endsWith("#pricing") || href === "/prix-atlas-pro-ontv") {
        window.gtag?.("event", "view_pricing", {
          link_text: link.textContent?.trim().slice(0, 80),
          page_path: pagePath,
        });
      } else if (href.startsWith("/blog/")) {
        window.gtag?.("event", "select_content", {
          content_type: "blog_article",
          item_id: href,
        });
      } else if (/^\/(abonnement|prix|essai|telecharger|installation|atlas-pro|probleme)-/.test(href)) {
        window.gtag?.("event", "select_content", {
          content_type: "seo_landing_page",
          item_id: href,
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);

  return null;
}

export function AnalyticsPageViews({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (!enabled) return;

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (localStorage.getItem(STORAGE_KEY) === "granted") {
      sendPageView();
    }
  }, [enabled, pathname]);

  return null;
}

export function AnalyticsConsentSettings({ enabled }: { enabled: boolean }) {
  const choice = useConsentChoice();

  if (!enabled) {
    return (
      <p className="text-sm text-white/55">
        La mesure d’audience n’est pas encore activée sur cette version du site.
      </p>
    );
  }

  const save = (nextChoice: ConsentChoice) => {
    saveConsentChoice(nextChoice);
  };

  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => save("granted")}
        className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white"
      >
        Autoriser la mesure
      </button>
      <button
        type="button"
        onClick={() => save("denied")}
        className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/75"
      >
        Refuser la mesure
      </button>
      <span className="text-xs text-white/45">
        Choix actuel : {choice === "granted" ? "autorisé" : choice === "denied" ? "refusé" : "non défini"}
      </span>
    </div>
  );
}
