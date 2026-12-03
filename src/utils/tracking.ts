export type TrackingLocation =
  | 'header'
  | 'hero'
  | 'services_grid'
  | 'national_coverage'
  | 'process_steps'
  | 'faq'
  | 'floating_button'
  | 'footer';

interface GtagWhatsAppEventParams {
  readonly event_category: 'lead';
  readonly event_label: string;
  readonly cta_location: TrackingLocation;
  readonly transport_type: 'beacon';
}

type GtagFunction = (
  command: 'event',
  eventName: 'whatsapp_click',
  params: GtagWhatsAppEventParams,
) => void;

declare global {
  interface Window {
    gtag?: GtagFunction;
  }
}

/**
 * Fires a Google Ads / GA4 conversion event when a visitor clicks any WhatsApp CTA.
 * Uses beacon transport so the event is reliably sent even when navigating to WhatsApp.
 */
export function trackWhatsAppClick(eventLabel: string, ctaLocation: TrackingLocation): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', 'whatsapp_click', {
    event_category: 'lead',
    event_label: eventLabel,
    cta_location: ctaLocation,
    transport_type: 'beacon',
  });
}
