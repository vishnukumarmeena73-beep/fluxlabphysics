declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
let gaInitialized = false;

/**
 * Dynamically boots Google Analytics 4 (`gtag.js`) once when `VITE_GA_MEASUREMENT_ID` is configured.
 * Disables automatic initial page_view so SPA route changes never double-count.
 */
export function initAnalytics(): void {
  if (typeof window === 'undefined' || !GA_ID || gaInitialized) return;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false,
    anonymize_ip: true,
  });
}

export function trackPageView(path: string, title?: string): void {
  if (typeof window === 'undefined' || !GA_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined' || !GA_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}
