export type TrackingLocation =
  | 'header'
  | 'hero'
  | 'services_grid'
  | 'national_coverage'
  | 'process_steps'
  | 'faq'
  | 'floating_button'
  | 'footer';

export type TrackedSectionName =
  | 'inicio'
  | 'servicios'
  | 'cobertura'
  | 'como-funciona'
  | 'preguntas'
  | 'footer';

export type ScrollDepthMilestone = 25 | 50 | 75 | 90;
export type EngagedTimeMilestone = 15 | 30 | 60;

interface GtagWhatsAppEventParams {
  readonly event_category: 'lead';
  readonly event_label: string;
  readonly cta_location: TrackingLocation;
  readonly transport_type: 'beacon';
}

interface GtagSectionViewEventParams {
  readonly event_category: 'engagement';
  readonly section_name: TrackedSectionName;
}

interface GtagScrollDepthEventParams {
  readonly event_category: 'engagement';
  readonly percent_scrolled: ScrollDepthMilestone;
}

interface GtagFaqOpenEventParams {
  readonly event_category: 'engagement';
  readonly event_label: string;
  readonly faq_question: string;
}

interface GtagNavClickEventParams {
  readonly event_category: 'navigation';
  readonly cta_location: 'header' | 'hero' | 'footer';
  readonly section_name: string;
}

interface GtagEngagedTimeEventParams {
  readonly event_category: 'engagement';
  readonly engagement_seconds: EngagedTimeMilestone;
}

type GtagEventMap = {
  readonly whatsapp_click: GtagWhatsAppEventParams;
  readonly section_view: GtagSectionViewEventParams;
  readonly scroll_depth: GtagScrollDepthEventParams;
  readonly faq_open: GtagFaqOpenEventParams;
  readonly nav_click: GtagNavClickEventParams;
  readonly engaged_time: GtagEngagedTimeEventParams;
};

type GtagEventName = keyof GtagEventMap;

type GtagFunction = <TEventName extends GtagEventName>(
  command: 'event',
  eventName: TEventName,
  params: GtagEventMap[TEventName],
) => void;

declare global {
  interface Window {
    gtag?: GtagFunction;
  }
}

function sendGtagEvent<TEventName extends GtagEventName>(
  eventName: TEventName,
  params: GtagEventMap[TEventName],
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  window.gtag('event', eventName, params);
}

/**
 * Fires a Google Ads / GA4 key conversion event when a visitor clicks any WhatsApp CTA.
 * Uses beacon transport so the event is reliably sent even when navigating to WhatsApp.
 */
export function trackWhatsAppClick(eventLabel: string, ctaLocation: TrackingLocation): void {
  sendGtagEvent('whatsapp_click', {
    event_category: 'lead',
    event_label: eventLabel,
    cta_location: ctaLocation,
    transport_type: 'beacon',
  });
}

/**
 * Fires once per page section when it enters the visitor's viewport.
 */
export function trackSectionView(sectionName: TrackedSectionName): void {
  sendGtagEvent('section_view', {
    event_category: 'engagement',
    section_name: sectionName,
  });
}

/**
 * Fires once per scroll depth milestone (25%, 50%, 75%, 90%).
 */
export function trackScrollDepth(percent: ScrollDepthMilestone): void {
  sendGtagEvent('scroll_depth', {
    event_category: 'engagement',
    percent_scrolled: percent,
  });
}

/**
 * Fires when a visitor expands an FAQ item so GA4 shows which objections matter most.
 */
export function trackFaqOpen(faqId: string, faqQuestion: string): void {
  sendGtagEvent('faq_open', {
    event_category: 'engagement',
    event_label: faqId,
    faq_question: faqQuestion,
  });
}

/**
 * Fires when a visitor clicks an internal navigation or anchor CTA.
 */
export function trackNavigationClick(
  sectionName: string,
  location: 'header' | 'hero' | 'footer',
): void {
  sendGtagEvent('nav_click', {
    event_category: 'navigation',
    cta_location: location,
    section_name: sectionName,
  });
}

/**
 * Fires when a visitor stays actively viewing the page for 15s, 30s, or 60s.
 */
export function trackEngagedTime(seconds: EngagedTimeMilestone): void {
  sendGtagEvent('engaged_time', {
    event_category: 'engagement',
    engagement_seconds: seconds,
  });
}

const TRACKED_SECTIONS: readonly TrackedSectionName[] = [
  'inicio',
  'servicios',
  'cobertura',
  'como-funciona',
  'preguntas',
  'footer',
];

const SCROLL_MILESTONES: readonly ScrollDepthMilestone[] = [25, 50, 75, 90];
const ENGAGED_TIME_MILESTONES: readonly EngagedTimeMilestone[] = [15, 30, 60];

function isTrackedSectionName(value: string): value is TrackedSectionName {
  return (TRACKED_SECTIONS as readonly string[]).includes(value);
}

/**
 * Initializes viewport section tracking, scroll-depth milestones, and active engaged-time events.
 * Returns a cleanup callback suitable for React's useEffect.
 */
export function initPageEngagementTracking(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const seenSections = new Set<TrackedSectionName>();
  const reachedScrollMilestones = new Set<ScrollDepthMilestone>();
  const reachedTimeMilestones = new Set<EngagedTimeMilestone>();

  // 1. Track section visibility via IntersectionObserver
  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const rawSectionName =
            entry.target.getAttribute('data-track-section') ?? entry.target.getAttribute('id');

          if (rawSectionName === null || !isTrackedSectionName(rawSectionName)) {
            continue;
          }

          const isTallSection = entry.boundingClientRect.height > window.innerHeight * 0.8;
          const isSufficientlyVisible = entry.intersectionRatio >= 0.35 || isTallSection;

          if (isSufficientlyVisible && !seenSections.has(rawSectionName)) {
            seenSections.add(rawSectionName);
            trackSectionView(rawSectionName);
            observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: [0.15, 0.35] },
    );

    for (const sectionName of TRACKED_SECTIONS) {
      const element =
        document.querySelector<HTMLElement>(`[data-track-section="${sectionName}"]`) ??
        document.getElementById(sectionName);

      if (element !== null) {
        observer.observe(element);
      }
    }
  }

  // 2. Track scroll depth milestones (25%, 50%, 75%, 90%)
  let scrollFrameId: number | null = null;

  const evaluateScrollDepth = (): void => {
    scrollFrameId = null;
    const documentHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const scrollableDistance = documentHeight - viewportHeight;

    if (scrollableDistance <= 0) {
      return;
    }

    const scrollPercent = Math.min(100, Math.round((window.scrollY / scrollableDistance) * 100));

    for (const milestone of SCROLL_MILESTONES) {
      if (scrollPercent >= milestone && !reachedScrollMilestones.has(milestone)) {
        reachedScrollMilestones.add(milestone);
        trackScrollDepth(milestone);
      }
    }
  };

  const handleScroll = (): void => {
    if (scrollFrameId !== null) {
      return;
    }
    scrollFrameId = window.requestAnimationFrame(evaluateScrollDepth);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  evaluateScrollDepth();

  // 3. Track active visible time on page (15s, 30s, 60s)
  let activeSeconds = 0;
  const intervalId = window.setInterval(() => {
    if (document.visibilityState !== 'visible') {
      return;
    }

    activeSeconds += 1;

    for (const milestone of ENGAGED_TIME_MILESTONES) {
      if (activeSeconds >= milestone && !reachedTimeMilestones.has(milestone)) {
        reachedTimeMilestones.add(milestone);
        trackEngagedTime(milestone);
      }
    }

    if (reachedTimeMilestones.size === ENGAGED_TIME_MILESTONES.length) {
      window.clearInterval(intervalId);
    }
  }, 1000);

  return () => {
    observer?.disconnect();
    window.removeEventListener('scroll', handleScroll);
    if (scrollFrameId !== null) {
      window.cancelAnimationFrame(scrollFrameId);
    }
    window.clearInterval(intervalId);
  };
}
