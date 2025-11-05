# Website Booking Integration Guide

This guide explains how to use the booking form component that integrates with the Dirt Free CRM system.

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Environment Setup](#environment-setup)
- [Using the BookingForm Component](#using-the-bookingform-component)
- [API Client Library](#api-client-library)
- [Tracking & Analytics](#tracking--analytics)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Overview

The booking integration consists of:

1. **Booking API Client** (`src/lib/api/booking.ts`) - Handles communication with CRM API
2. **Booking Utilities** (`src/lib/utils/booking.ts`) - Validation and helper functions
3. **BookingForm Component** (`src/components/booking/BookingForm.tsx`) - Complete booking form UI
4. **Confirmation Page** (`src/app/booking-confirmation/page.tsx`) - Success page after booking

## Quick Start

### 1. Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

**Required variables:**
```env
NEXT_PUBLIC_CRM_API_URL=https://crm.dirtfreecarpet.com
NEXT_PUBLIC_WEBSITE_URL=https://dirtfreecarpet.com
```

### 2. Add BookingForm to a Page

```tsx
import { BookingForm } from '@/components/booking/BookingForm';

export default function BookingPage() {
  return (
    <div className="container mx-auto py-12">
      <h1>Book Your Service</h1>
      <BookingForm variant="full" />
    </div>
  );
}
```

### 3. That's it!

The form will:
- Validate all input
- Calculate estimated pricing
- Submit to CRM API
- Track UTM parameters
- Send Google Analytics events
- Redirect to confirmation page

## Environment Setup

### Development

```env
NEXT_PUBLIC_CRM_API_URL=http://localhost:3000
NEXT_PUBLIC_WEBSITE_URL=http://localhost:3000
```

Make sure the CRM is running on port 3000.

### Production

```env
NEXT_PUBLIC_CRM_API_URL=https://crm.dirtfreecarpet.com
NEXT_PUBLIC_WEBSITE_URL=https://dirtfreecarpet.com
```

Make sure CORS is configured in the CRM middleware to allow your website domain.

## Using the BookingForm Component

### Basic Usage

```tsx
import { BookingForm } from '@/components/booking/BookingForm';

<BookingForm />
```

### With Props

```tsx
<BookingForm
  variant="full"              // 'full' | 'compact' | 'modal'
  initialService="carpet_cleaning"  // Pre-select a service
  onSuccess={(response) => {
    console.log('Booking confirmed:', response);
  }}
  onError={(error) => {
    console.error('Booking failed:', error);
  }}
  className="custom-class"
/>
```

### Variants

**Full Variant** - Multi-step wizard with progress bar
```tsx
<BookingForm variant="full" />
```

**Compact Variant** - Single page form
```tsx
<BookingForm variant="compact" />
```

**Modal Variant** - Designed for popups
```tsx
<BookingForm variant="modal" />
```

### Pre-selecting a Service

Pass the service type as a prop:

```tsx
// On carpet cleaning service page
<BookingForm initialService="carpet_cleaning" />

// On tile & grout page
<BookingForm initialService="tile_grout" />
```

Available service types:
- `carpet_cleaning`
- `tile_grout`
- `upholstery`
- `area_rug`
- `water_damage`
- `pet_treatment`
- `scotchgard`

## API Client Library

### Using the Booking API Directly

```typescript
import { bookingApi, type BookingFormData } from '@/lib/api/booking';

const bookingData: BookingFormData = {
  customerInfo: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '7135551234',
    address: {
      street: '123 Main St',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
    },
  },
  serviceInfo: {
    serviceType: 'carpet_cleaning',
    roomCount: 3,
    preferredDate: '2025-11-01',
    preferredTime: 'morning',
    urgency: 'standard',
  },
  notes: 'Please call before coming',
  referralSource: 'google',
};

try {
  const response = await bookingApi.submitBooking(bookingData);
  console.log('Booking ID:', response.bookingId);
  console.log('Confirmation:', response.confirmationNumber);
  console.log('Price:', response.estimatedPrice);
} catch (error) {
  console.error('Booking failed:', error);
}
```

### Calculate Price Estimate

```typescript
import { calculateEstimatedPrice } from '@/lib/api/booking';

const price = calculateEstimatedPrice({
  serviceType: 'carpet_cleaning',
  roomCount: 5,
  urgency: 'same-day', // +50% surcharge
});

console.log('Estimated price:', price); // e.g., 262.5 (5 rooms * $35 * 1.5)
```

### Check Availability

```typescript
import { checkAvailability } from '@/lib/api/booking';

const availability = await checkAvailability('2025-11-01', 'carpet_cleaning');

if (availability.available) {
  console.log('Available time slots:', availability.timeSlots);
}
```

## Tracking & Analytics

### UTM Parameters

The booking API automatically captures UTM parameters from the URL:

```
https://dirtfreecarpet.com/book?utm_source=google&utm_medium=cpc&utm_campaign=fall2025
```

These are stored in session storage and included with the booking submission.

### Manual UTM Tracking

```typescript
import { storeUTMParams, getStoredUTMParams } from '@/lib/api/booking';

// Store current URL params
storeUTMParams();

// Retrieve stored params
const utmParams = getStoredUTMParams();
console.log(utmParams); // { source: 'google', medium: 'cpc', ... }
```

### Google Analytics Conversion

The BookingForm automatically sends a conversion event to Google Analytics on successful booking:

```typescript
gtag('event', 'conversion', {
  send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
  value: estimatedPrice,
  currency: 'USD',
  transaction_id: confirmationNumber,
});
```

Make sure `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID` is set in your environment variables.

## Validation

### Form Validation

The booking utilities provide comprehensive validation:

```typescript
import { validateBookingForm } from '@/lib/utils/booking';

const validation = validateBookingForm(formData);

if (validation.isValid) {
  // Submit form
} else {
  // Show errors
  console.log(validation.errors);
  console.log(validation.warnings);
}
```

### Field-Specific Validation

```typescript
import {
  validateEmail,
  validatePhone,
  validateZipCode,
  validateFutureDate,
} from '@/lib/utils/booking';

const isValidEmail = validateEmail('john@example.com'); // true
const isValidPhone = validatePhone('713-555-1234'); // true
const isValidZip = validateZipCode('77001'); // true
const isValidDate = validateFutureDate('2025-11-01'); // true
```

## Testing

### Manual Testing

1. Fill out the booking form with test data
2. Use test credit card: `4242 4242 4242 4242`
3. Check that you receive confirmation email
4. Verify booking appears in CRM dashboard

### Using curl

```bash
curl -X POST https://crm.dirtfreecarpet.com/api/public/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "customerInfo": {
      "firstName": "Test",
      "lastName": "User",
      "email": "test@example.com",
      "phone": "7135551234",
      "address": {
        "street": "123 Test St",
        "city": "Houston",
        "state": "TX",
        "zipCode": "77001"
      }
    },
    "serviceInfo": {
      "serviceType": "carpet_cleaning",
      "roomCount": 3,
      "preferredDate": "2025-11-01",
      "preferredTime": "morning",
      "urgency": "standard"
    },
    "notes": "Test booking",
    "referralSource": "test"
  }'
```

### Automated Testing

```typescript
// Example with Jest/Vitest
import { submitBooking } from '@/lib/api/booking';

test('submits booking successfully', async () => {
  const mockData = {
    // ... test booking data
  };

  const response = await submitBooking(mockData);

  expect(response.success).toBe(true);
  expect(response.bookingId).toBeDefined();
  expect(response.confirmationNumber).toBeDefined();
});
```

## Troubleshooting

### CORS Errors

**Problem:** `Access to fetch at 'https://crm.dirtfreecarpet.com/api/public/bookings' has been blocked by CORS policy`

**Solution:** Make sure the CRM's `NEXT_PUBLIC_WEBSITE_URL` environment variable matches your website domain exactly.

### 429 Too Many Requests

**Problem:** Getting rate limited when testing

**Solution:** The API has a rate limit of 5 requests per minute per IP. Wait 60 seconds between test submissions or use different IP addresses.

### Validation Errors

**Problem:** Form won't submit even though all fields are filled

**Solution:** Check the browser console for validation errors. Common issues:
- Phone number must be 10 digits
- ZIP code must be 5 digits
- Email must be valid format
- Date must be today or in the future
- State must be 2-letter code (e.g., TX not Texas)

### Booking Not Showing in CRM

**Problem:** Booking submission succeeds but doesn't appear in CRM

**Solution:**
1. Check the CRM database directly
2. Verify the `customer_id` and `job_id` in the response
3. Check CRM server logs for errors
4. Ensure Supabase connection is working

### Price Calculation Issues

**Problem:** Estimated price doesn't match expectations

**Solution:** Price calculation formula:
```
base_price = service_type_price * room_count (or calculated from sq ft)
final_price = base_price * urgency_multiplier
  - standard: 1.0x
  - next-day: 1.25x
  - same-day: 1.5x
```

Example:
```
Service: Carpet Cleaning ($35/room)
Rooms: 5
Urgency: Same-day
Price: $35 * 5 * 1.5 = $262.50
```

### Form Data Not Persisting

**Problem:** Form data disappears on page refresh

**Solution:** The form auto-saves to localStorage. Make sure:
1. localStorage is enabled in browser
2. Not in incognito/private mode
3. Check `booking-form-draft-{variant}` in localStorage

### Confirmation Page Not Loading

**Problem:** Redirected to confirmation page but shows error

**Solution:** The confirmation page expects query parameters:
```
/booking-confirmation?id=ABC123&price=262
```

Make sure the BookingForm is passing these parameters on redirect.

## Support

For additional support:

- **Documentation:** See `/docs/WEBSITE_BOOKING_INTEGRATION.md` in the CRM repo
- **API Reference:** Check CRM's public API documentation
- **Issues:** Contact the development team

## Related Files

- `src/lib/api/booking.ts` - API client
- `src/lib/utils/booking.ts` - Validation utilities
- `src/components/booking/BookingForm.tsx` - Form component
- `src/app/booking-confirmation/page.tsx` - Confirmation page
- `.env.example` - Environment variables template
