"use client";

import { useEffect, useState } from "react";

// Google Analytics for askin-portfolio.vercel.app. It only loads after the
// visitor accepts, never runs on local previews, and sends no ad data.
const MEASUREMENT_ID = "G-EV6E77RFEX";
const PREFERENCE_KEY = "askin-portfolio-analytics";
const LIVE_HOST = "askin-portfolio.vercel.app";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<string, unknown>;

let started = false;

function startAnalytics() {
  const w = window as unknown as GtagWindow;
  if (started || w.location.hostname !== LIVE_HOST) return;
  started = true;
  w[`ga-disable-${MEASUREMENT_ID}`] = false;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  w.gtag("js", new Date());
  w.gtag("config", MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
}

function stopAnalytics() {
  const w = window as unknown as GtagWindow;
  w[`ga-disable-${MEASUREMENT_ID}`] = true;
  const own = ["_ga", `_ga_${MEASUREMENT_ID.slice(2)}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!own.includes(name)) continue;
    for (const domain of ["", `; domain=${w.location.hostname}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

export default function Analytics() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    let preference: string | null = null;
    try {
      preference = localStorage.getItem(PREFERENCE_KEY);
    } catch {
      // Storage unavailable: ask again on this page.
    }
    if (preference === "accepted") startAnalytics();
    // Show the choice only on the live site, never on local previews.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (preference !== "declined" && window.location.hostname === LIVE_HOST) setAsk(true);
  }, []);

  function choose(value: "accepted" | "declined") {
    try {
      localStorage.setItem(PREFERENCE_KEY, value);
    } catch {
      // Keep the page usable without storage.
    }
    if (value === "accepted") startAnalytics();
    else stopAnalytics();
    setAsk(false);
  }

  if (!ask) return null;
  return (
    <section className="analytics-notice" aria-label="Website analytics choice">
      <p>
        May I count visits with Google Analytics? It helps me see which projects people look at.
        No ads, no personal profiles.
      </p>
      <div className="analytics-actions">
        <button type="button" onClick={() => choose("accepted")}>Accept</button>
        <button type="button" className="secondary" onClick={() => choose("declined")}>No thanks</button>
      </div>
    </section>
  );
}
