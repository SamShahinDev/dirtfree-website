// tests/e2e/critical-flows/utils/test-helpers.ts
import { Page, expect } from '@playwright/test';
import { TestResult, TestCustomer } from '../types';

export class TestHelpers {
  constructor(private page: Page) {}

  async takeScreenshot(name: string): Promise<string> {
    const timestamp = Date.now();
    const screenshotPath = `screenshots/${name}-${timestamp}.png`;
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    return screenshotPath;
  }

  async waitForElement(selector: string, timeout = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  async fillFormField(selector: string, value: string): Promise<void> {
    await this.page.fill(selector, value);
    await this.page.waitForTimeout(100); // Small delay for form validation
  }

  async selectDropdownOption(selector: string, value: string): Promise<void> {
    await this.page.selectOption(selector, value);
    await this.page.waitForTimeout(100);
  }

  async clickWithRetry(selector: string, retries = 3): Promise<void> {
    for (let i = 0; i < retries; i++) {
      try {
        await this.page.click(selector);
        break;
      } catch (error) {
        if (i === retries - 1) throw error;
        await this.page.waitForTimeout(500);
      }
    }
  }

  async verifyFormValidation(
    fieldSelector: string,
    invalidValue: string,
    errorSelector: string
  ): Promise<void> {
    await this.fillFormField(fieldSelector, invalidValue);
    await this.page.blur(fieldSelector);
    await expect(this.page.locator(errorSelector)).toBeVisible();
  }

  async verifySuccessMessage(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
    await expect(this.page.locator(selector)).toContainText(/success|submitted|received/i);
  }

  async measureExecutionTime<T>(operation: () => Promise<T>): Promise<{ result: T; duration: number }> {
    const startTime = Date.now();
    const result = await operation();
    const duration = Date.now() - startTime;
    return { result, duration };
  }

  async checkMobileInteractions(): Promise<void> {
    // Test touch interactions on mobile
    if (await this.isMobileViewport()) {
      await this.testTouchInteractions();
    }
  }

  private async isMobileViewport(): Promise<boolean> {
    const viewport = this.page.viewportSize();
    return viewport ? viewport.width <= 768 : false;
  }

  private async testTouchInteractions(): Promise<void> {
    // Test swipe gestures, touch targets, etc.
    const touchTargets = await this.page.locator('button, [role="button"], input').all();
    
    for (const target of touchTargets) {
      const boundingBox = await target.boundingBox();
      if (boundingBox && (boundingBox.width < 44 || boundingBox.height < 44)) {
        console.warn('Touch target too small:', await target.textContent());
      }
    }
  }
}