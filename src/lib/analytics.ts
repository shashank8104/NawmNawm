export type AnalyticsEventName =
  | "homepage_view"
  | "hero_cta_click"
  | "baby_scene_view"
  | "product_reveal_view"
  | "product_click"
  | "ingredients_view"
  | "founder_story_view"
  | "contact_form_submit"
  | "instagram_click";

export interface AnalyticsPayload {
  label?: string;
  href?: string;
  section?: string;
  [key: string]: string | number | boolean | undefined;
}

/**
 * Privacy-conscious analytics event tracker.
 * Ready to connect to Google Analytics, Plausible, or a custom endpoint
 * once analytics credentials are supplied.
 */
export function trackEvent(
  event: AnalyticsEventName,
  payload?: AnalyticsPayload
): void {
  if (typeof window === "undefined") return;

  // Dispatch custom event so any consented analytics script can subscribe
  window.dispatchEvent(
    new CustomEvent("nawmnawm:analytics", {
      detail: {
        event,
        payload,
        timestamp: new Date().toISOString(),
      },
    })
  );

  // Support window.dataLayer if GTM/GA4 is configured later
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
  };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event,
      ...payload,
    });
  }
}
