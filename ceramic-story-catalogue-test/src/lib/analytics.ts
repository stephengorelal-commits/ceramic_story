export type AnalyticsEvent = "page_view" | "phone_click" | "whatsapp_click" | "enquiry_form_attempt" | "brand_page_view" | "category_interaction" | "showroom_visit_click" | "directions_click";
export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, params);
}
