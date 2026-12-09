"use client";

import { useEffect, useState } from "react";

type CookieChoice = { necessary: true; analytics: boolean; savedAt: string; version: 1 };
const STORAGE_KEY = "asturias-a-la-mesa-cookie-consent-v1";
const GA_ID = "G-5Z6DSZVW1K";

declare global {
  interface Window {
    dataLayer?: unknown[][];
    __asturiasGaLoaded?: boolean;
    gtag?: (...args: unknown[]) => void;
  }
}

function readChoice(): CookieChoice | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieChoice;
    if (parsed.version !== 1 || typeof parsed.analytics !== "boolean" || typeof parsed.savedAt !== "string") return null;
    const savedAt = new Date(parsed.savedAt).getTime();
    const maxAge = 24 * 30 * 24 * 60 * 60 * 1000;
    if (!Number.isFinite(savedAt) || Date.now() - savedAt > maxAge) return null;
    return parsed;
  } catch { return null; }
}

function saveChoice(analytics: boolean): CookieChoice {
  const choice: CookieChoice = { necessary: true, analytics, savedAt: new Date().toISOString(), version: 1 };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(choice)); } catch {}
  return choice;
}

function applyAnalyticsConsent(allowed: boolean) {
  if (typeof window === "undefined") return;
  if (allowed) {
    window.dataLayer = window.dataLayer || [];
    (window as Window & { [key: string]: unknown })["ga-disable-" + GA_ID] = false;
    window.gtag = window.gtag || function (...args: unknown[]) { window.dataLayer?.push(args); };
    window.gtag("consent", "update", { analytics_storage: "granted" });
    if (!window.__asturiasGaLoaded) {
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
      script.dataset.cookieCategory = "analytics";
      document.head.appendChild(script);
      window.__asturiasGaLoaded = true;
    }
  } else {
    (window as Window & { [key: string]: unknown })["ga-disable-" + GA_ID] = true;
    if (window.gtag) window.gtag("consent", "update", { analytics_storage: "denied" });
    document.cookie.split(";").forEach((item) => {
      const name = item.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax";
      }
    });
  }
}

export default function CookieBanner() {
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [ready, setReady] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    setAnalytics(saved?.analytics ?? false);
    if (saved?.analytics) applyAnalyticsConsent(true);
    setReady(true);
  }, []);

  function choose(allowAnalytics: boolean) {
    const saved = saveChoice(allowAnalytics);
    setChoice(saved);
    setAnalytics(allowAnalytics);
    applyAnalyticsConsent(allowAnalytics);
    setSettingsOpen(false);
  }

  function openSettings() {
    setAnalytics(choice?.analytics ?? false);
    setSettingsOpen(true);
  }

  if (!ready) return null;

  return (
    <>
      {!choice && !settingsOpen && (
        <section className="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-title">
          <div className="cookie-banner-copy">
            <span className="cookie-kicker">TU PRIVACIDAD</span>
            <h2 id="cookie-title">Una cosa antes de seguir</h2>
            <p>
              Utilizamos almacenamiento necesario para que la web funcione y, si nos das permiso,
              cookies analíticas de Google Analytics para entender cómo se utiliza Asturias a la Mesa.
              Puedes aceptar, rechazar o configurar las cookies opcionales.
              <a href="/politica-de-cookies/"> Más información</a>.
            </p>
          </div>
          <div className="cookie-actions">
            <button type="button" className="cookie-button cookie-button-secondary" onClick={() => choose(false)}>Rechazar</button>
            <button type="button" className="cookie-button cookie-button-secondary" onClick={openSettings}>Configurar</button>
            <button type="button" className="cookie-button cookie-button-primary" onClick={() => choose(true)}>Aceptar</button>
          </div>
        </section>
      )}

      {settingsOpen && (
        <div className="cookie-backdrop">
          <section className="cookie-settings" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title">
            <div className="cookie-settings-head">
              <div><span className="cookie-kicker">PREFERENCIAS</span><h2 id="cookie-settings-title">Configura tus cookies</h2></div>
              <button type="button" className="cookie-close" aria-label="Cerrar configuración" onClick={() => setSettingsOpen(false)}>×</button>
            </div>
            <p className="cookie-settings-intro">Puedes elegir qué cookies permites. Las necesarias están siempre activas porque permiten guardar tu elección y ofrecer las funciones básicas de la web.</p>
            <div className="cookie-category">
              <div><strong>Almacenamiento necesario</strong><p>Imprescindibles para el funcionamiento básico y para recordar tus preferencias.</p></div>
              <span className="cookie-always-on">Siempre activas</span>
            </div>
            <div className="cookie-category">
              <div><strong>Cookies analíticas</strong><p>Google Analytics 4 nos ayuda a conocer el uso de la web y mejorar sus contenidos. Solo se activa si lo autorizas.</p></div>
              <label className="cookie-switch">
                <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} aria-label="Permitir cookies analíticas" />
                <span className="cookie-switch-track" />
              </label>
            </div>
            <p className="cookie-settings-link"><a href="/politica-de-cookies/">Consultar la política de cookies</a></p>
            <div className="cookie-settings-actions">
              <button type="button" className="cookie-button cookie-button-secondary" onClick={() => choose(false)}>Rechazar opcionales</button>
              <button type="button" className="cookie-button cookie-button-primary" onClick={() => choose(analytics)}>Guardar mi selección</button>
            </div>
          </section>
        </div>
      )}

      {choice && <button type="button" className="cookie-preferences-link" onClick={openSettings}>Preferencias de cookies</button>}
    </>
  );
}
