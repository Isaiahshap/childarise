type GtagEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js',
      targetOrName: string,
      params?: GtagEventParams
    ) => void;
  }
}

/**
 * Fire a Google Analytics event when gtag is available.
 * Do not include sensitive personal or family circumstances.
 */
export function trackEvent(name: string, params?: GtagEventParams) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', name, params);
}
