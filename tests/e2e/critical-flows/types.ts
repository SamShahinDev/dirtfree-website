// tests/e2e/critical-flows/types.ts
export interface TestResult {
  success: boolean;
  duration: number;
  errors: string[];
  screenshots: string[];
}

export interface TestCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  zipCode: string;
}

export interface TestQuoteData {
  serviceType: string;
  propertyType: 'residential' | 'commercial';
  squareFootage: number;
  rooms: number;
  frequency: 'one-time' | 'weekly' | 'bi-weekly' | 'monthly';
  extras: string[];
}

export interface QuoteJourneySteps {
  selectService: () => Promise<void>;
  fillPropertyDetails: (data: TestQuoteData) => Promise<void>;
  fillLocationSchedule: (zipCode: string, date: string) => Promise<void>;
  fillContactInfo: (customer: TestCustomer) => Promise<void>;
  submitQuote: () => Promise<TestResult>;
}

export interface BookingJourneySteps {
  selectAvailableSlot: (date: string, time: string) => Promise<void>;
  fillServiceDetails: (service: string) => Promise<void>;
  fillCustomerInfo: (customer: TestCustomer) => Promise<void>;
  confirmBooking: () => Promise<TestResult>;
}

export interface ContactJourneySteps {
  fillContactForm: (data: ContactFormData) => Promise<void>;
  submitContactForm: () => Promise<TestResult>;
  testClickToCall: (phoneNumber: string) => Promise<TestResult>;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredContact: 'phone' | 'email' | 'sms';
}

export interface DatabaseRecord {
  id: string;
  type: 'quote' | 'booking' | 'contact';
  status: string;
  customer: TestCustomer;
  createdAt: Date;
}