// src/lib/utils/booking.ts
/**
 * Booking Validation and Utility Functions
 *
 * This module provides validation, sanitization, and helper functions
 * for the booking form and workflow.
 */

import type { CustomerInfo, ServiceInfo, BookingFormData } from '../api/booking';

// ============================================================================
// Types
// ============================================================================

export type { BookingFormData } from '../api/booking';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  warnings: Record<string, string>;
}

export interface BookingStep {
  id: string;
  title: string;
  description?: string;
  fields: string[];
  optional?: boolean;
}

// ============================================================================
// Step Configuration
// ============================================================================

const BOOKING_STEPS: BookingStep[] = [
  {
    id: 'personal-info',
    title: 'Personal Information',
    description: 'Tell us who you are',
    fields: [
      'customerInfo.firstName',
      'customerInfo.lastName',
      'customerInfo.email',
      'customerInfo.phone',
    ],
  },
  {
    id: 'address-info',
    title: 'Service Address',
    description: 'Where should we come?',
    fields: [
      'customerInfo.address.street',
      'customerInfo.address.city',
      'customerInfo.address.state',
      'customerInfo.address.zipCode',
    ],
  },
  {
    id: 'booking-details',
    title: 'Booking Details',
    description: 'What service do you need?',
    fields: [
      'serviceInfo.serviceType',
      'serviceInfo.preferredDate',
      'serviceInfo.preferredTime',
    ],
  },
  {
    id: 'service-details',
    title: 'Service Details',
    description: 'Additional service information',
    fields: [
      'serviceInfo.roomCount',
      'serviceInfo.squareFootage',
      'serviceInfo.urgency',
    ],
    optional: true,
  },
  {
    id: 'additional-info',
    title: 'Additional Information',
    description: 'Anything else we should know?',
    fields: ['notes', 'referralSource'],
    optional: true,
  },
  {
    id: 'confirmation',
    title: 'Confirmation',
    description: 'Review your booking',
    fields: [],
    optional: true,
  },
];

export function getBookingStepConfig(): BookingStep[] {
  return BOOKING_STEPS;
}

export function getBookingStep(stepId: string): BookingStep | undefined {
  return BOOKING_STEPS.find(step => step.id === stepId);
}

// ============================================================================
// Validation Functions
// ============================================================================

/**
 * Validate email address
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (US format)
 */
export function validatePhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, '');
  return digitsOnly.length === 10 || digitsOnly.length === 11;
}

/**
 * Validate ZIP code (US format)
 */
export function validateZipCode(zipCode: string): boolean {
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zipCode);
}

/**
 * Validate date is today or in the future
 */
export function validateFutureDate(dateString: string): boolean {
  try {
    const date = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today;
  } catch {
    return false;
  }
}

/**
 * Validate customer information
 */
export function validateCustomerInfo(
  customerInfo: Partial<CustomerInfo>
): ValidationResult {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  // First name
  if (!customerInfo.firstName?.trim()) {
    errors['customerInfo.firstName'] = 'First name is required';
  } else if (customerInfo.firstName.length < 2) {
    errors['customerInfo.firstName'] = 'First name must be at least 2 characters';
  } else if (customerInfo.firstName.length > 50) {
    errors['customerInfo.firstName'] = 'First name must not exceed 50 characters';
  }

  // Last name
  if (!customerInfo.lastName?.trim()) {
    errors['customerInfo.lastName'] = 'Last name is required';
  } else if (customerInfo.lastName.length < 2) {
    errors['customerInfo.lastName'] = 'Last name must be at least 2 characters';
  } else if (customerInfo.lastName.length > 50) {
    errors['customerInfo.lastName'] = 'Last name must not exceed 50 characters';
  }

  // Email
  if (!customerInfo.email?.trim()) {
    errors['customerInfo.email'] = 'Email is required';
  } else if (!validateEmail(customerInfo.email)) {
    errors['customerInfo.email'] = 'Please enter a valid email address';
  }

  // Phone
  if (!customerInfo.phone?.trim()) {
    errors['customerInfo.phone'] = 'Phone number is required';
  } else if (!validatePhone(customerInfo.phone)) {
    errors['customerInfo.phone'] = 'Please enter a valid 10-digit phone number';
  }

  // Address
  if (customerInfo.address) {
    const { street, city, state, zipCode } = customerInfo.address;

    if (!street?.trim()) {
      errors['customerInfo.address.street'] = 'Street address is required';
    } else if (street.length < 5) {
      errors['customerInfo.address.street'] = 'Please enter a complete street address';
    }

    if (!city?.trim()) {
      errors['customerInfo.address.city'] = 'City is required';
    } else if (city.length < 2) {
      errors['customerInfo.address.city'] = 'Please enter a valid city name';
    }

    if (!state?.trim()) {
      errors['customerInfo.address.state'] = 'State is required';
    } else if (state.length !== 2) {
      errors['customerInfo.address.state'] = 'Please use 2-letter state code (e.g., TX)';
    }

    if (!zipCode?.trim()) {
      errors['customerInfo.address.zipCode'] = 'ZIP code is required';
    } else if (!validateZipCode(zipCode)) {
      errors['customerInfo.address.zipCode'] = 'Please enter a valid ZIP code';
    }
  } else {
    errors['customerInfo.address'] = 'Address is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate service information
 */
export function validateServiceInfo(
  serviceInfo: Partial<ServiceInfo>
): ValidationResult {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};

  // Service type
  const validServiceTypes = [
    'carpet_cleaning',
    'tile_grout',
    'upholstery',
    'area_rug',
    'water_damage',
    'pet_treatment',
    'scotchgard',
  ];

  if (!serviceInfo.serviceType) {
    errors['serviceInfo.serviceType'] = 'Please select a service type';
  } else if (!validServiceTypes.includes(serviceInfo.serviceType)) {
    errors['serviceInfo.serviceType'] = 'Invalid service type selected';
  }

  // Room count validation
  if (serviceInfo.roomCount !== undefined) {
    if (serviceInfo.roomCount < 1) {
      errors['serviceInfo.roomCount'] = 'Room count must be at least 1';
    } else if (serviceInfo.roomCount > 20) {
      errors['serviceInfo.roomCount'] = 'Room count cannot exceed 20';
    } else if (serviceInfo.roomCount > 10) {
      warnings['serviceInfo.roomCount'] =
        'Large jobs may require special scheduling - we\'ll call to confirm';
    }
  }

  // Square footage validation
  if (serviceInfo.squareFootage !== undefined) {
    if (serviceInfo.squareFootage < 100) {
      errors['serviceInfo.squareFootage'] = 'Square footage must be at least 100';
    } else if (serviceInfo.squareFootage > 10000) {
      errors['serviceInfo.squareFootage'] = 'Square footage cannot exceed 10,000';
    } else if (serviceInfo.squareFootage > 5000) {
      warnings['serviceInfo.squareFootage'] =
        'Large areas may require multiple technicians - we\'ll call to confirm';
    }
  }

  // Preferred date
  if (!serviceInfo.preferredDate) {
    errors['serviceInfo.preferredDate'] = 'Please select a preferred date';
  } else if (!validateFutureDate(serviceInfo.preferredDate)) {
    errors['serviceInfo.preferredDate'] = 'Date must be today or in the future';
  }

  // Preferred time
  const validTimes = ['morning', 'afternoon', 'evening'];
  if (!serviceInfo.preferredTime) {
    errors['serviceInfo.preferredTime'] = 'Please select a preferred time';
  } else if (!validTimes.includes(serviceInfo.preferredTime)) {
    errors['serviceInfo.preferredTime'] = 'Invalid time slot selected';
  }

  // Urgency
  if (serviceInfo.urgency) {
    const validUrgencies = ['standard', 'same-day', 'next-day'];
    if (!validUrgencies.includes(serviceInfo.urgency)) {
      errors['serviceInfo.urgency'] = 'Invalid urgency level';
    } else if (serviceInfo.urgency === 'same-day') {
      warnings['serviceInfo.urgency'] =
        'Same-day service includes a 50% surcharge and is subject to availability';
    } else if (serviceInfo.urgency === 'next-day') {
      warnings['serviceInfo.urgency'] =
        'Next-day service includes a 25% surcharge';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings,
  };
}

/**
 * Validate a specific booking step
 */
export function validateBookingStep(
  stepId: string,
  formData: Partial<BookingFormData>
): ValidationResult {
  const step = getBookingStep(stepId);

  if (!step) {
    return {
      isValid: false,
      errors: { step: 'Invalid step' },
      warnings: {},
    };
  }

  // Optional steps are always valid
  if (step.optional) {
    return {
      isValid: true,
      errors: {},
      warnings: {},
    };
  }

  // Validate based on step ID
  switch (stepId) {
    case 'personal-info':
      return validateCustomerInfo(formData.customerInfo || {});

    case 'address-info':
      return validateCustomerInfo(formData.customerInfo || {});

    case 'booking-details':
    case 'service-details':
      return validateServiceInfo(formData.serviceInfo || {});

    case 'additional-info':
    case 'confirmation':
      return {
        isValid: true,
        errors: {},
        warnings: {},
      };

    default:
      return {
        isValid: true,
        errors: {},
        warnings: {},
      };
  }
}

/**
 * Validate entire booking form
 */
export function validateBookingForm(
  formData: Partial<BookingFormData>
): ValidationResult {
  const customerValidation = validateCustomerInfo(formData.customerInfo || {});
  const serviceValidation = validateServiceInfo(formData.serviceInfo || {});

  const errors = {
    ...customerValidation.errors,
    ...serviceValidation.errors,
  };

  const warnings = {
    ...customerValidation.warnings,
    ...serviceValidation.warnings,
  };

  // Additional validations
  if (formData.notes && formData.notes.length > 500) {
    errors['notes'] = 'Notes must not exceed 500 characters';
  }

  if (formData.referralSource && formData.referralSource.length > 100) {
    errors['referralSource'] = 'Referral source must not exceed 100 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    warnings,
  };
}

// ============================================================================
// Sanitization Functions
// ============================================================================

/**
 * Sanitize string input (trim and remove extra whitespace)
 */
export function sanitizeString(input: string | undefined): string {
  if (!input) return '';
  return input.trim().replace(/\s+/g, ' ');
}

/**
 * Sanitize phone number (keep only digits and format)
 */
export function sanitizePhone(phone: string | undefined): string {
  if (!phone) return '';
  const digitsOnly = phone.replace(/\D/g, '');

  // Add +1 prefix if 10 digits
  if (digitsOnly.length === 10) {
    return `+1${digitsOnly}`;
  }

  // Add + prefix if 11 digits starting with 1
  if (digitsOnly.length === 11 && digitsOnly.startsWith('1')) {
    return `+${digitsOnly}`;
  }

  return phone;
}

/**
 * Sanitize booking form data before submission
 */
export function sanitizeFormData(
  formData: Partial<BookingFormData>
): BookingFormData {
  const sanitized: any = {
    customerInfo: {
      firstName: sanitizeString(formData.customerInfo?.firstName),
      lastName: sanitizeString(formData.customerInfo?.lastName),
      email: sanitizeString(formData.customerInfo?.email)?.toLowerCase(),
      phone: sanitizePhone(formData.customerInfo?.phone),
      address: {
        street: sanitizeString(formData.customerInfo?.address?.street),
        city: sanitizeString(formData.customerInfo?.address?.city),
        state: sanitizeString(formData.customerInfo?.address?.state)?.toUpperCase(),
        zipCode: sanitizeString(formData.customerInfo?.address?.zipCode),
      },
    },
    serviceInfo: {
      serviceType: formData.serviceInfo?.serviceType,
      roomCount: formData.serviceInfo?.roomCount,
      squareFootage: formData.serviceInfo?.squareFootage,
      preferredDate: formData.serviceInfo?.preferredDate,
      preferredTime: formData.serviceInfo?.preferredTime,
      urgency: formData.serviceInfo?.urgency || 'standard',
    },
    notes: sanitizeString(formData.notes),
    referralSource: sanitizeString(formData.referralSource),
    utmParams: formData.utmParams,
  };

  return sanitized;
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Format service type for display
 */
export function formatServiceType(serviceType: string): string {
  const labels: Record<string, string> = {
    carpet_cleaning: 'Carpet Cleaning',
    tile_grout: 'Tile & Grout Cleaning',
    upholstery: 'Upholstery Cleaning',
    area_rug: 'Area Rug Cleaning',
    water_damage: 'Water Damage Restoration',
    pet_treatment: 'Pet Stain & Odor Treatment',
    scotchgard: 'Scotchgard Protection',
  };

  return labels[serviceType] || serviceType;
}

/**
 * Format time slot for display
 */
export function formatTimeSlot(timeSlot: string): string {
  const labels: Record<string, string> = {
    morning: 'Morning (8 AM - 12 PM)',
    afternoon: 'Afternoon (12 PM - 5 PM)',
    evening: 'Evening (5 PM - 8 PM)',
  };

  return labels[timeSlot] || timeSlot;
}

/**
 * Format urgency for display
 */
export function formatUrgency(urgency: string): string {
  const labels: Record<string, string> = {
    standard: 'Standard (2-7 days)',
    'next-day': 'Next Day (+25% surcharge)',
    'same-day': 'Same Day (+50% surcharge)',
  };

  return labels[urgency] || urgency;
}

/**
 * Get completion percentage of booking form
 */
export function getBookingCompletionPercentage(
  formData: Partial<BookingFormData>
): number {
  let totalFields = 0;
  let completedFields = 0;

  // Count customer info fields
  const customerFields = [
    formData.customerInfo?.firstName,
    formData.customerInfo?.lastName,
    formData.customerInfo?.email,
    formData.customerInfo?.phone,
    formData.customerInfo?.address?.street,
    formData.customerInfo?.address?.city,
    formData.customerInfo?.address?.state,
    formData.customerInfo?.address?.zipCode,
  ];

  totalFields += customerFields.length;
  completedFields += customerFields.filter(field => field?.trim()).length;

  // Count service info fields
  const serviceFields = [
    formData.serviceInfo?.serviceType,
    formData.serviceInfo?.preferredDate,
    formData.serviceInfo?.preferredTime,
  ];

  totalFields += serviceFields.length;
  completedFields += serviceFields.filter(field => field).length;

  return Math.round((completedFields / totalFields) * 100);
}

/**
 * Check if booking form is complete (all required fields filled)
 */
export function isBookingFormComplete(
  formData: Partial<BookingFormData>
): boolean {
  const validation = validateBookingForm(formData);
  return validation.isValid;
}
