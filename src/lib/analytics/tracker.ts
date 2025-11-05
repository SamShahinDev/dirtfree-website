// Website Analytics Tracker
// Tracks user behavior and conversions on the website

// ============================================================================
// Types
// ============================================================================

interface AnalyticsEvent {
  eventType: string;
  pagePath?: string;
  referrer?: string;
  sessionId: string;
  visitorId: string;
  metadata?: Record<string, any>;
}

interface UTMParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

// ============================================================================
// WebsiteAnalytics Class
// ============================================================================

class WebsiteAnalytics {
  private sessionId: string;
  private visitorId: string;
  private utmParams: UTMParams;
  private endpoint: string;

  constructor() {
    this.sessionId = '';
    this.visitorId = '';
    this.utmParams = {};
    this.endpoint = process.env.NEXT_PUBLIC_CRM_URL || 'https://crm.dirtfreecarpet.com';

    // Only initialize in browser
    if (typeof window !== 'undefined') {
      this.sessionId = this.getOrCreateSessionId();
      this.visitorId = this.getOrCreateVisitorId();
      this.utmParams = this.captureUTMParams();
    }
  }

  // ==========================================================================
  // Session & Visitor Management
  // ==========================================================================

  /**
   * Get or create a unique session ID
   * Stored in sessionStorage (cleared when tab closes)
   */
  private getOrCreateSessionId(): string {
    if (typeof window === 'undefined') return '';

    let sessionId = sessionStorage.getItem('session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('session_id', sessionId);
    }
    return sessionId;
  }

  /**
   * Get or create a unique visitor ID
   * Stored in localStorage (persists across sessions)
   */
  private getOrCreateVisitorId(): string {
    if (typeof window === 'undefined') return '';

    let visitorId = localStorage.getItem('visitor_id');
    if (!visitorId) {
      visitorId = `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('visitor_id', visitorId);
    }
    return visitorId;
  }

  // ==========================================================================
  // UTM Parameter Tracking
  // ==========================================================================

  /**
   * Capture UTM parameters from URL and store in session
   * UTM params are preserved throughout the session for attribution
   */
  private captureUTMParams(): UTMParams {
    if (typeof window === 'undefined') return {};

    const params = new URLSearchParams(window.location.search);
    const utmParams: UTMParams = {};

    const utmKeys: (keyof UTMParams)[] = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
    ];

    utmKeys.forEach((key) => {
      const value = params.get(key);
      if (value) {
        utmParams[key] = value;
        // Store in session for attribution across pages
        sessionStorage.setItem(key, value);
      } else {
        // Try to retrieve from session storage
        const storedValue = sessionStorage.getItem(key);
        if (storedValue) {
          utmParams[key] = storedValue;
        }
      }
    });

    return utmParams;
  }

  // ==========================================================================
  // Core Tracking Function
  // ==========================================================================

  /**
   * Track an analytics event
   * Sends event data to CRM analytics endpoint
   */
  async trackEvent(eventType: string, metadata?: Record<string, any>): Promise<void> {
    if (typeof window === 'undefined') return;

    const event: AnalyticsEvent = {
      eventType,
      pagePath: window.location.pathname,
      referrer: document.referrer,
      sessionId: this.sessionId,
      visitorId: this.visitorId,
      metadata: {
        ...metadata,
        ...this.utmParams,
        timestamp: new Date().toISOString(),
        url: window.location.href,
      },
    };

    try {
      await fetch(`${this.endpoint}/api/public/analytics/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(event),
        // Use keepalive to ensure tracking completes even if user navigates away
        keepalive: true,
      });
    } catch (error) {
      // Silently fail - don't break user experience
      console.error('Analytics tracking failed:', error);
    }
  }

  // ==========================================================================
  // Convenience Tracking Methods
  // ==========================================================================

  /**
   * Track page view
   * Call this on every route change
   */
  trackPageView(): void {
    if (typeof window === 'undefined') return;

    this.trackEvent('page_view', {
      title: document.title,
      path: window.location.pathname,
      search: window.location.search,
    });
  }

  /**
   * Track when user starts booking flow
   */
  trackBookingStarted(): void {
    this.trackEvent('booking_started', {
      page: window.location.pathname,
    });
  }

  /**
   * Track service selection in booking flow
   */
  trackServiceSelected(service: string): void {
    this.trackEvent('service_selected', {
      service,
    });
  }

  /**
   * Track completed booking
   * Links this session to a customer and job
   */
  trackBookingCompleted(bookingId: string, customerId: string): void {
    this.trackEvent('booking_completed', {
      bookingId,
      customerId,
    });
  }

  /**
   * Track phone number click
   * Important conversion metric
   */
  trackPhoneClick(phoneNumber?: string): void {
    this.trackEvent('phone_clicked', {
      phoneNumber,
    });
  }

  /**
   * Track form submission
   */
  trackFormSubmitted(formType: string, formData?: Record<string, any>): void {
    this.trackEvent('form_submitted', {
      formType,
      ...formData,
    });
  }

  /**
   * Track button click
   */
  trackButtonClick(buttonName: string, location: string): void {
    this.trackEvent('button_clicked', {
      buttonName,
      location,
    });
  }

  /**
   * Track service info view
   */
  trackServiceViewed(serviceName: string): void {
    this.trackEvent('service_viewed', {
      serviceName,
    });
  }

  /**
   * Track review/testimonial interaction
   */
  trackReviewInteraction(action: 'view' | 'click', reviewId?: string): void {
    this.trackEvent('review_interaction', {
      action,
      reviewId,
    });
  }

  /**
   * Track promotional banner click
   */
  trackPromoClick(promoName: string, promoDetails?: Record<string, any>): void {
    this.trackEvent('promo_clicked', {
      promoName,
      ...promoDetails,
    });
  }

  /**
   * Track email capture (newsletter signup, etc.)
   */
  trackEmailCapture(email: string, source: string): void {
    this.trackEvent('email_captured', {
      email,
      source,
    });
  }

  /**
   * Track scroll depth
   * Useful for understanding content engagement
   */
  trackScrollDepth(depth: number): void {
    this.trackEvent('scroll_depth', {
      depth,
      page: window.location.pathname,
    });
  }

  /**
   * Track time on page
   * Called when user leaves page
   */
  trackTimeOnPage(seconds: number): void {
    this.trackEvent('time_on_page', {
      seconds,
      page: window.location.pathname,
    });
  }

  // ==========================================================================
  // Getters
  // ==========================================================================

  getSessionId(): string {
    return this.sessionId;
  }

  getVisitorId(): string {
    return this.visitorId;
  }

  getUTMParams(): UTMParams {
    return { ...this.utmParams };
  }
}

// ============================================================================
// Export Singleton Instance
// ============================================================================

export const analytics = new WebsiteAnalytics();

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Setup automatic scroll depth tracking
 * Tracks 25%, 50%, 75%, and 100% scroll depths
 */
export function setupScrollTracking(): void {
  if (typeof window === 'undefined') return;

  const trackedDepths = new Set<number>();

  const trackScroll = () => {
    const scrollPercent = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    const milestones = [25, 50, 75, 100];
    for (const milestone of milestones) {
      if (scrollPercent >= milestone && !trackedDepths.has(milestone)) {
        trackedDepths.add(milestone);
        analytics.trackScrollDepth(milestone);
      }
    }
  };

  window.addEventListener('scroll', trackScroll, { passive: true });

  // Cleanup function
  return () => {
    window.removeEventListener('scroll', trackScroll);
  };
}

/**
 * Setup automatic time on page tracking
 * Tracks how long user stays on page before leaving
 */
export function setupTimeTracking(): void {
  if (typeof window === 'undefined') return;

  const startTime = Date.now();

  const trackTime = () => {
    const seconds = Math.round((Date.now() - startTime) / 1000);
    analytics.trackTimeOnPage(seconds);
  };

  // Track on page unload
  window.addEventListener('beforeunload', trackTime);

  // Track on visibility change (tab switching)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      trackTime();
    }
  });
}
