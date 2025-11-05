export interface PerformanceMetrics {
  lighthouse: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  coreWebVitals: {
    fcp: number; // First Contentful Paint
    lcp: number; // Largest Contentful Paint
    fid: number; // First Input Delay
    cls: number; // Cumulative Layout Shift
    inp: number; // Interaction to Next Paint (new metric)
  };
  loadTimes: {
    ttfb: number; // Time to First Byte
    domComplete: number;
    loadComplete: number;
    firstByte: number;
  };
  resourceMetrics: {
    totalSize: number;
    imageSize: number;
    jsSize: number;
    cssSize: number;
    fontSize: number;
    unusedCss: number;
    unusedJs: number;
  };
}

export interface PerformanceTest {
  url: string;
  device: 'mobile' | 'desktop';
  connection: '3g' | '4g' | 'wifi';
  metrics: PerformanceMetrics;
  passed: boolean;
  timestamp: number;
  screenshots?: string[];
}

export interface PerformanceThresholds {
  lighthouse: {
    performance: 90;
    accessibility: 100;
    bestPractices: 95;
    seo: 100;
  };
  coreWebVitals: {
    fcp: 1500; // ms
    lcp: 2500; // ms
    fid: 100;  // ms
    cls: 0.1;  // score
    inp: 200;  // ms
  };
  loadTimes: {
    ttfb: 200;
    domComplete: 3000;
    loadComplete: 5000;
  };
  resources: {
    totalSize: 2 * 1024 * 1024; // 2MB
    imageSize: 1 * 1024 * 1024; // 1MB
    jsSize: 500 * 1024; // 500KB
    cssSize: 100 * 1024; // 100KB
    unusedCssThreshold: 0.1; // 10%
    unusedJsThreshold: 0.1; // 10%
  };
}

export interface LoadTestConfig {
  concurrent: number;
  duration: number; // seconds
  rampUp: number; // seconds
  endpoints: string[];
}

export interface LoadTestResult {
  endpoint: string;
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  averageResponseTime: number;
  p95ResponseTime: number;
  p99ResponseTime: number;
  requestsPerSecond: number;
  errors: Array<{
    type: string;
    count: number;
    message: string;
  }>;
}

export const PERFORMANCE_THRESHOLDS: PerformanceThresholds = {
  lighthouse: {
    performance: 90,
    accessibility: 100,
    bestPractices: 95,
    seo: 100,
  },
  coreWebVitals: {
    fcp: 1500,
    lcp: 2500,
    fid: 100,
    cls: 0.1,
    inp: 200,
  },
  loadTimes: {
    ttfb: 200,
    domComplete: 3000,
    loadComplete: 5000,
  },
  resources: {
    totalSize: 2 * 1024 * 1024,
    imageSize: 1 * 1024 * 1024,
    jsSize: 500 * 1024,
    cssSize: 100 * 1024,
    unusedCssThreshold: 0.1,
    unusedJsThreshold: 0.1,
  },
};