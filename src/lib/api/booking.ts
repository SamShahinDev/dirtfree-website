// src/lib/api/booking.ts
/**
 * Booking API Client
 *
 * This module provides the client-side API for submitting bookings
 * from the website to the CRM system's public booking endpoint.
 */

// ============================================================================
// Types
// ============================================================================

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface ServiceInfo {
  serviceType:
    | 'carpet_cleaning'
    | 'tile_grout'
    | 'upholstery'
    | 'area_rug'
    | 'water_damage'
    | 'pet_treatment'
    | 'scotchgard';
  roomCount?: number;
  squareFootage?: number;
  preferredDate: string; // ISO date string
  preferredTime: 'morning' | 'afternoon' | 'evening';
  urgency?: 'standard' | 'same-day' | 'next-day';
}

export interface UTMParams {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
}

export interface BookingFormData {
  customerInfo: CustomerInfo;
  serviceInfo: ServiceInfo;
  notes?: string;
  referralSource?: string;
  utmParams?: UTMParams;
}

export interface BookingResponse {
  success: boolean;
  bookingId: string;
  customerId: string;
  estimatedPrice: number;
  message: string;
  confirmationNumber: string;
}

export interface BookingError {
  success: false;
  error: string;
  details?: Array<{
    field: string;
    message: string;
  }>;
}

// ============================================================================
// Configuration
// ============================================================================

const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_CRM_API_URL || 'http://localhost:3000',
  endpoint: '/api/public/bookings',
  timeout: 30000, // 30 seconds
  retryAttempts: 3,
  retryDelay: 1000, // 1 second
};

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get UTM parameters from the URL
 */
export function getUTMParams(): UTMParams {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get('utm_source') || undefined,
    medium: params.get('utm_medium') || undefined,
    campaign: params.get('utm_campaign') || undefined,
    content: params.get('utm_content') || undefined,
    term: params.get('utm_term') || undefined,
  };
}

/**
 * Store UTM parameters in session storage for later use
 */
export function storeUTMParams(): void {
  if (typeof window === 'undefined') return;

  const params = getUTMParams();
  if (Object.keys(params).length > 0) {
    sessionStorage.setItem('utm_params', JSON.stringify(params));
  }
}

/**
 * Get stored UTM parameters from session storage
 */
export function getStoredUTMParams(): UTMParams {
  if (typeof window === 'undefined') return {};

  try {
    const stored = sessionStorage.getItem('utm_params');
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.warn('Failed to parse stored UTM params:', error);
    return {};
  }
}

/**
 * Sleep utility for retry logic
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Check if an error is retryable
 */
function isRetryableError(error: any): boolean {
  // Retry on network errors or 5xx server errors
  if (!error.response) return true; // Network error
  const status = error.response.status;
  return status >= 500 && status < 600;
}

// ============================================================================
// API Client
// ============================================================================

export class BookingAPIError extends Error {
  public details?: BookingError['details'];
  public statusCode?: number;

  constructor(message: string, details?: BookingError['details'], statusCode?: number) {
    super(message);
    this.name = 'BookingAPIError';
    this.details = details;
    this.statusCode = statusCode;
  }
}

/**
 * Submit a booking to the CRM system
 *
 * @param bookingData - The booking data to submit
 * @param options - Optional configuration for the request
 * @returns Promise resolving to booking response
 * @throws BookingAPIError if the booking fails
 */
export async function submitBooking(
  bookingData: BookingFormData,
  options: {
    includeUTMParams?: boolean;
    timeout?: number;
    retryAttempts?: number;
  } = {}
): Promise<BookingResponse> {
  const {
    includeUTMParams = true,
    timeout = API_CONFIG.timeout,
    retryAttempts = API_CONFIG.retryAttempts,
  } = options;

  // Merge UTM params if requested
  const finalData: BookingFormData = {
    ...bookingData,
    utmParams: includeUTMParams
      ? { ...getStoredUTMParams(), ...bookingData.utmParams }
      : bookingData.utmParams,
  };

  const url = `${API_CONFIG.baseUrl}${API_CONFIG.endpoint}`;
  let lastError: any;

  // Retry loop
  for (let attempt = 1; attempt <= retryAttempts; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Parse response
      const data = await response.json();

      if (!response.ok) {
        const errorData = data as BookingError;
        throw new BookingAPIError(
          errorData.error || `Booking failed with status ${response.status}`,
          errorData.details,
          response.status
        );
      }

      // Success
      return data as BookingResponse;

    } catch (error: any) {
      lastError = error;

      // Don't retry if it's not a retryable error
      if (error instanceof BookingAPIError && !isRetryableError({ response: { status: error.statusCode } })) {
        throw error;
      }

      // Don't retry on abort (timeout)
      if (error.name === 'AbortError') {
        throw new BookingAPIError('Request timeout - please try again', undefined, 408);
      }

      // If this was the last attempt, throw the error
      if (attempt === retryAttempts) {
        break;
      }

      // Wait before retrying (exponential backoff)
      await sleep(API_CONFIG.retryDelay * attempt);
    }
  }

  // If we got here, all retries failed
  if (lastError instanceof BookingAPIError) {
    throw lastError;
  }

  throw new BookingAPIError(
    lastError?.message || 'Failed to submit booking after multiple attempts',
    undefined,
    500
  );
}

/**
 * Check if a date is available for booking
 *
 * @param date - The date to check (YYYY-MM-DD format)
 * @param serviceType - Optional service type filter
 * @returns Promise resolving to availability status
 */
export async function checkAvailability(
  date: string,
  serviceType?: ServiceInfo['serviceType']
): Promise<{
  available: boolean;
  message?: string;
  timeSlots?: Array<{
    time: 'morning' | 'afternoon' | 'evening';
    available: boolean;
  }>;
}> {
  // This would call a CRM endpoint to check availability
  // For now, returning a placeholder
  // TODO: Implement when CRM availability endpoint is ready
  return {
    available: true,
    timeSlots: [
      { time: 'morning', available: true },
      { time: 'afternoon', available: true },
      { time: 'evening', available: true },
    ],
  };
}

/**
 * Calculate estimated price for a service
 *
 * @param serviceInfo - Service information
 * @returns Estimated price
 */
export function calculateEstimatedPrice(serviceInfo: ServiceInfo): number {
  const basePrices: Record<ServiceInfo['serviceType'], number> = {
    carpet_cleaning: 35, // per room
    tile_grout: 50,
    upholstery: 75,
    area_rug: 125,
    water_damage: 200,
    pet_treatment: 25,
    scotchgard: 15,
  };

  let estimatedPrice = 0;
  const basePrice = basePrices[serviceInfo.serviceType] || 0;

  if (serviceInfo.roomCount) {
    estimatedPrice = basePrice * serviceInfo.roomCount;
  } else if (serviceInfo.squareFootage) {
    estimatedPrice = Math.ceil(serviceInfo.squareFootage / 200) * basePrice;
  } else {
    estimatedPrice = basePrice;
  }

  // Apply urgency pricing
  if (serviceInfo.urgency === 'same-day') {
    estimatedPrice *= 1.5; // 50% surcharge
  } else if (serviceInfo.urgency === 'next-day') {
    estimatedPrice *= 1.25; // 25% surcharge
  }

  return Math.round(estimatedPrice);
}

// ============================================================================
// Default Export (API Client Object)
// ============================================================================

export const bookingApi = {
  submitBooking,
  checkAvailability,
  calculateEstimatedPrice,
  getUTMParams,
  storeUTMParams,
  getStoredUTMParams,
};

export default bookingApi;
