export interface MobileTestConfig {
  devices: Array<{
    name: string;
    viewport: { width: number; height: number };
    userAgent: string;
    isMobile: boolean;
    deviceScaleFactor?: number;
    hasTouch?: boolean;
  }>;
}

export interface TouchTestScenarios {
  tapTargets: {
    buttons: string[];
    links: string[];
    formFields: string[];
  };
  gestures: {
    swipe: string[];
    pinchZoom: string[];
    scroll: string[];
  };
}

export interface ResponsiveBreakpoints {
  mobile: { min: number; max: number };
  tablet: { min: number; max: number };
  desktop: { min: number; max: number };
}

export interface MobilePerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
}

export interface TouchGestureOptions {
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  duration?: number;
  steps?: number;
}