export interface BrowserMatrix {
  browsers: Array<{
    name: 'chrome' | 'firefox' | 'safari' | 'edge';
    versions: string[];
    os: 'windows' | 'macos' | 'ios' | 'android';
  }>;
}

export interface FeatureSupport {
  css: {
    grid: boolean;
    flexbox: boolean;
    customProperties: boolean;
    aspectRatio: boolean;
  };
  javascript: {
    es2020: boolean;
    asyncAwait: boolean;
    modules: boolean;
    intersectionObserver: boolean;
  };
  apis: {
    fetch: boolean;
    localStorage: boolean;
    geolocation: boolean;
    clipboard: boolean;
  };
}

export interface CompatibilityTest {
  feature: string;
  browser: string;
  version: string;
  supported: boolean;
  fallback: string | null;
  polyfillRequired: boolean;
}

export interface ViewportConfig {
  width: number;
  height: number;
  deviceScaleFactor: number;
  isMobile: boolean;
  hasTouch: boolean;
}

export const BROWSER_MATRIX: BrowserMatrix = {
  browsers: [
    {
      name: 'chrome',
      versions: ['118', '119'],
      os: 'windows'
    },
    {
      name: 'chrome',
      versions: ['118', '119'],
      os: 'macos'
    },
    {
      name: 'chrome',
      versions: ['118', '119'],
      os: 'android'
    },
    {
      name: 'firefox',
      versions: ['118', '119'],
      os: 'windows'
    },
    {
      name: 'firefox',
      versions: ['118', '119'],
      os: 'macos'
    },
    {
      name: 'safari',
      versions: ['16', '17'],
      os: 'macos'
    },
    {
      name: 'safari',
      versions: ['16', '17'],
      os: 'ios'
    },
    {
      name: 'edge',
      versions: ['118', '119'],
      os: 'windows'
    }
  ]
};

export const MOBILE_VIEWPORTS: Record<string, ViewportConfig> = {
  iphone: {
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true
  },
  ipad: {
    width: 768,
    height: 1024,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true
  },
  android: {
    width: 360,
    height: 640,
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true
  }
};

export const DESKTOP_VIEWPORTS: Record<string, ViewportConfig> = {
  desktop: {
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false
  },
  laptop: {
    width: 1366,
    height: 768,
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false
  }
};