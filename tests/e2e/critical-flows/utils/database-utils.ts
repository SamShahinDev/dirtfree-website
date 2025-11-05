// tests/e2e/critical-flows/utils/database-utils.ts
import { DatabaseRecord, TestCustomer } from '../types';

export class DatabaseUtils {
  private apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:3000/api';

  async verifyRecordCreated(
    type: 'quote' | 'booking' | 'contact',
    customer: TestCustomer
  ): Promise<DatabaseRecord | null> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/test/verify-record`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, customer })
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Database verification error:', error);
    }
    
    return null;
  }

  async cleanupTestData(email: string): Promise<void> {
    try {
      await fetch(`${this.apiBaseUrl}/test/cleanup`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }

  async verifyNotificationSent(
    type: 'email' | 'sms',
    recipient: string
  ): Promise<boolean> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/test/verify-notification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, recipient })
      });

      const result = await response.json();
      return result.sent === true;
    } catch (error) {
      console.error('Notification verification error:', error);
      return false;
    }
  }
}