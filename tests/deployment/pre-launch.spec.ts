// tests/deployment/pre-launch.spec.ts
import { test, expect } from '@playwright/test';
import { LaunchChecklist, HealthCheck } from './types';
import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';

class PreLaunchValidator {
  private baseUrl: string;
  private checklist: LaunchChecklist;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.checklist = this.initializeChecklist();
  }

  private initializeChecklist(): LaunchChecklist {
    return {
      technical: {
        ssl: false,
        dns: false,
        redirects: false,
        sitemap: false,
        robots: false,
        analytics: false,
        monitoring: false
      },
      content: {
        allPagesLoaded: false,
        imagesOptimized: false,
        formsWorking: false,
        contactInfo: false,
        legalPages: false
      },
      integrations: {
        crm: false,
        email: false,
        sms: false,
        chatbot: false,
        payments: false
      },
      seo: {
        metaTags: false,
        schema: false,
        searchConsole: false,
        localBusiness: false
      }
    };
  }

  async validateSSL(): Promise<boolean> {
    try {
      const response = await axios.get(this.baseUrl, {
        timeout: 10000,
        validateStatus: () => true
      });
      
      const isHttps = this.baseUrl.startsWith('https://');
      const hasValidCert = response.status < 400;
      
      this.checklist.technical.ssl = isHttps && hasValidCert;
      return this.checklist.technical.ssl;
    } catch (error) {
      console.error('SSL validation failed:', error);
      return false;
    }
  }

  async validateDNS(): Promise<boolean> {
    try {
      const domains = [
        this.baseUrl,
        `www.${this.baseUrl.replace(/https?:\/\//, '')}`,
        this.baseUrl.replace('www.', '')
      ];

      const results = await Promise.all(
        domains.map(async (domain) => {
          try {
            const response = await axios.get(domain, { 
              timeout: 5000,
              maxRedirects: 5
            });
            return response.status === 200;
          } catch {
            return false;
          }
        })
      );

      this.checklist.technical.dns = results.some(result => result);
      return this.checklist.technical.dns;
    } catch (error) {
      console.error('DNS validation failed:', error);
      return false;
    }
  }

  async validateRedirects(): Promise<boolean> {
    const redirectTests = [
      { from: '/old-about', to: '/about' },
      { from: '/services.html', to: '/services' },
      { from: '/contact.php', to: '/contact' }
    ];

    try {
      const results = await Promise.all(
        redirectTests.map(async ({ from, to }) => {
          try {
            const response = await axios.get(`${this.baseUrl}${from}`, {
              maxRedirects: 0,
              validateStatus: (status) => status === 301 || status === 302
            });
            
            const location = response.headers.location;
            return location?.includes(to) || false;
          } catch (error: any) {
            return error.response?.status === 301 || error.response?.status === 302;
          }
        })
      );

      this.checklist.technical.redirects = results.every(Boolean);
      return this.checklist.technical.redirects;
    } catch (error) {
      console.error('Redirect validation failed:', error);
      return false;
    }
  }

  async validateSitemap(): Promise<boolean> {
    try {
      const response = await axios.get(`${this.baseUrl}/sitemap.xml`);
      const parser = new XMLParser();
      const sitemap = parser.parse(response.data);
      
      const hasValidStructure = sitemap.urlset && sitemap.urlset.url;
      const urlCount = Array.isArray(sitemap.urlset.url) ? 
        sitemap.urlset.url.length : 1;
      
      this.checklist.technical.sitemap = hasValidStructure && urlCount > 0;
      return this.checklist.technical.sitemap;
    } catch (error) {
      console.error('Sitemap validation failed:', error);
      return false;
    }
  }

  async validateRobots(): Promise<boolean> {
    try {
      const response = await axios.get(`${this.baseUrl}/robots.txt`);
      const robotsContent = response.data.toLowerCase();
      
      const hasUserAgent = robotsContent.includes('user-agent:');
      const hasSitemap = robotsContent.includes('sitemap:');
      
      this.checklist.technical.robots = hasUserAgent && hasSitemap;
      return this.checklist.technical.robots;
    } catch (error) {
      console.error('Robots.txt validation failed:', error);
      return false;
    }
  }

  getChecklist(): LaunchChecklist {
    return this.checklist;
  }

  isReadyForLaunch(): boolean {
    const allSections = [
      this.checklist.technical,
      this.checklist.content,
      this.checklist.integrations,
      this.checklist.seo
    ];

    return allSections.every(section => 
      Object.values(section).every(Boolean)
    );
  }
}

test.describe('Pre-Launch Deployment Validation', () => {
  let validator: PreLaunchValidator;
  const baseUrl = process.env.PRODUCTION_URL || 'https://your-ortho-site.com';

  test.beforeAll(async () => {
    validator = new PreLaunchValidator(baseUrl);
  });

  test('SSL Certificate should be valid and properly configured', async () => {
    const isValid = await validator.validateSSL();
    expect(isValid).toBe(true);
  });

  test('DNS should be properly propagated', async () => {
    const isValid = await validator.validateDNS();
    expect(isValid).toBe(true);
  });

  test('URL redirects should be working correctly', async () => {
    const isValid = await validator.validateRedirects();
    expect(isValid).toBe(true);
  });

  test('Sitemap.xml should be accessible and valid', async () => {
    const isValid = await validator.validateSitemap();
    expect(isValid).toBe(true);
  });

  test('Robots.txt should be configured correctly', async () => {
    const isValid = await validator.validateRobots();
    expect(isValid).toBe(true);
  });

  test('All critical pages should load successfully', async ({ page }) => {
    const criticalPages = [
      '/',
      '/about',
      '/services',
      '/treatments/braces',
      '/treatments/invisalign',
      '/contact',
      '/appointment'
    ];

    for (const pagePath of criticalPages) {
      const response = await page.goto(`${baseUrl}${pagePath}`);
      expect(response?.status()).toBe(200);
      
      // Check for essential elements
      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('main')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();
    }

    validator.getChecklist().content.allPagesLoaded = true;
  });

  test('All images should be optimized and loading', async ({ page }) => {
    await page.goto(baseUrl);
    
    const images = page.locator('img');
    const imageCount = await images.count();
    
    expect(imageCount).toBeGreaterThan(0);
    
    for (let i = 0; i < Math.min(imageCount, 10); i++) {
      const img = images.nth(i);
      await expect(img).toBeVisible();
      
      const src = await img.getAttribute('src');
      const alt = await img.getAttribute('alt');
      
      expect(src).toBeTruthy();
      expect(alt).toBeTruthy();
    }

    validator.getChecklist().content.imagesOptimized = true;
  });

  test('Contact forms should be working', async ({ page }) => {
    await page.goto(`${baseUrl}/contact`);
    
    // Test contact form
    await page.fill('[name="name"]', 'Test User');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="phone"]', '555-0123');
    await page.fill('[name="message"]', 'Test message for launch validation');
    
    const submitPromise = page.waitForResponse('/api/contact');
    await page.click('button[type="submit"]');
    
    const response = await submitPromise;
    expect(response.status()).toBe(200);

    validator.getChecklist().content.formsWorking = true;
  });

  test('Google Analytics should be tracking', async ({ page }) => {
    await page.goto(baseUrl);
    
    // Check for GA4 tracking code
    const gaScript = page.locator('script[src*="gtag/js"]');
    await expect(gaScript).toHaveCount(1);
    
    // Verify gtag configuration
    const hasGtagConfig = await page.evaluate(() => {
      return typeof window.gtag === 'function';
    });
    
    expect(hasGtagConfig).toBe(true);
    validator.getChecklist().technical.analytics = true;
  });

  test('Legal pages should be present and complete', async ({ page }) => {
    const legalPages = ['/privacy', '/terms', '/accessibility'];
    
    for (const pagePath of legalPages) {
      await page.goto(`${baseUrl}${pagePath}`);
      
      const content = page.locator('main');
      await expect(content).toBeVisible();
      
      const textContent = await content.textContent();
      expect(textContent!.length).toBeGreaterThan(500);
    }

    validator.getChecklist().content.legalPages = true;
  });

  test('SEO meta tags should be properly configured', async ({ page }) => {
    const pages = ['/', '/about', '/services'];
    
    for (const pagePath of pages) {
      await page.goto(`${baseUrl}${pagePath}`);
      
      const title = await page.locator('title').textContent();
      const description = await page.getAttribute('meta[name="description"]', 'content');
      const viewport = await page.getAttribute('meta[name="viewport"]', 'content');
      
      expect(title).toBeTruthy();
      expect(title!.length).toBeGreaterThan(10);
      expect(title!.length).toBeLessThan(70);
      
      expect(description).toBeTruthy();
      expect(description!.length).toBeGreaterThan(50);
      expect(description!.length).toBeLessThan(160);
      
      expect(viewport).toBe('width=device-width, initial-scale=1');
    }

    validator.getChecklist().seo.metaTags = true;
  });

  test('Structured data should be implemented', async ({ page }) => {
    await page.goto(baseUrl);
    
    const structuredData = page.locator('script[type="application/ld+json"]');
    await expect(structuredData).toHaveCount(1, { timeout: 10000 });
    
    const jsonData = await structuredData.textContent();
    const parsedData = JSON.parse(jsonData!);
    
    expect(parsedData['@type']).toBe('Dentist');
    expect(parsedData.name).toBeTruthy();
    expect(parsedData.address).toBeTruthy();
    expect(parsedData.telephone).toBeTruthy();

    validator.getChecklist().seo.schema = true;
    validator.getChecklist().seo.localBusiness = true;
  });

  test.afterAll(async () => {
    const checklist = validator.getChecklist();
    const isReady = validator.isReadyForLaunch();
    
    console.log('Launch Checklist Results:', JSON.stringify(checklist, null, 2));
    console.log('Ready for Launch:', isReady);
    
    if (!isReady) {
      const failedItems: string[] = [];
      
      Object.entries(checklist).forEach(([section, items]) => {
        Object.entries(items).forEach(([item, status]) => {
          if (!status) {
            failedItems.push(`${section}.${item}`);
          }
        });
      });
      
      console.error('Failed items:', failedItems);
    }
    
    expect(isReady).toBe(true);
  });
});