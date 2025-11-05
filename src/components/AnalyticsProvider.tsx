// Analytics Provider Component
// Handles automatic page view tracking and analytics initialization

'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { analytics, setupScrollTracking, setupTimeTracking } from '@/lib/analytics/tracker';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Track page views on route change
  useEffect(() => {
    // Small delay to ensure page is loaded
    const timeout = setTimeout(() => {
      analytics.trackPageView();
    }, 100);

    return () => clearTimeout(timeout);
  }, [pathname, searchParams]);

  // Setup scroll and time tracking once on mount
  useEffect(() => {
    // Setup scroll depth tracking
    const cleanupScroll = setupScrollTracking();

    // Setup time on page tracking
    setupTimeTracking();

    return () => {
      // Cleanup scroll tracking
      if (cleanupScroll) {
        cleanupScroll();
      }
    };
  }, []);

  return <>{children}</>;
}
