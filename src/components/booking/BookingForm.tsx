// src/components/booking/BookingForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormInput } from '@/components/forms/form-input';
import { FormPhoneInput } from '@/components/forms/form-phone-input';
import { FormSelect } from '@/components/forms/form-select';
import { FormZipInput } from '@/components/forms/form-zip-input';
import { FormTextarea } from '@/components/forms/form-textarea';
import {
  bookingApi,
  calculateEstimatedPrice,
  storeUTMParams,
  type BookingFormData,
  type BookingResponse,
} from '@/lib/api/booking';
import {
  validateBookingForm,
  formatServiceType,
  formatTimeSlot,
  formatUrgency,
  getBookingCompletionPercentage,
} from '@/lib/utils/booking';
import { cn } from '@/lib/utils';

// ============================================================================
// Types
// ============================================================================

interface BookingFormProps {
  variant?: 'full' | 'compact' | 'modal';
  initialService?: string;
  onSuccess?: (response: BookingResponse) => void;
  onError?: (error: string) => void;
  className?: string;
}

// ============================================================================
// Form Options
// ============================================================================

const serviceOptions = [
  { value: '', label: 'Select a service' },
  { value: 'carpet_cleaning', label: 'Carpet Cleaning' },
  { value: 'tile_grout', label: 'Tile & Grout Cleaning' },
  { value: 'upholstery', label: 'Upholstery Cleaning' },
  { value: 'area_rug', label: 'Area Rug Cleaning' },
  { value: 'water_damage', label: 'Water Damage Restoration' },
  { value: 'pet_treatment', label: 'Pet Stain & Odor Treatment' },
  { value: 'scotchgard', label: 'Scotchgard Protection' },
];

const timeSlotOptions = [
  { value: '', label: 'Select preferred time' },
  { value: 'morning', label: 'Morning (8 AM - 12 PM)' },
  { value: 'afternoon', label: 'Afternoon (12 PM - 5 PM)' },
  { value: 'evening', label: 'Evening (5 PM - 8 PM)' },
];

const urgencyOptions = [
  { value: 'standard', label: 'Standard (2-7 days)' },
  { value: 'next-day', label: 'Next Day (+25% surcharge)' },
  { value: 'same-day', label: 'Same Day (+50% surcharge)' },
];

const referralOptions = [
  { value: '', label: 'How did you hear about us?' },
  { value: 'google', label: 'Google Search' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'referral', label: 'Friend/Family Referral' },
  { value: 'flyer', label: 'Flyer/Advertisement' },
  { value: 'return-customer', label: 'Returning Customer' },
  { value: 'other', label: 'Other' },
];

// ============================================================================
// Initial Form Data
// ============================================================================

const initialFormData: Partial<BookingFormData> = {
  customerInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: 'TX',
      zipCode: '',
    },
  },
  serviceInfo: {
    serviceType: 'carpet_cleaning' as any,
    preferredDate: '',
    preferredTime: 'morning' as any,
    urgency: 'standard',
  },
  notes: '',
  referralSource: '',
};

// ============================================================================
// Component
// ============================================================================

export function BookingForm({
  variant = 'full',
  initialService,
  onSuccess,
  onError,
  className,
}: BookingFormProps) {
  const [formData, setFormData] = useState<Partial<BookingFormData>>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [warnings, setWarnings] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [hasInteracted, setHasInteracted] = useState(false);

  const router = useRouter();
  const isCompact = variant === 'compact';
  const isModal = variant === 'modal';
  const totalSteps = isCompact ? 2 : 4;

  // Auto-save key for draft recovery
  const autoSaveKey = `booking-form-draft-${variant}`;

  // ============================================================================
  // Effects
  // ============================================================================

  // Store UTM parameters on mount
  useEffect(() => {
    storeUTMParams();
  }, []);

  // Initialize form data
  useEffect(() => {
    // Load saved draft
    const savedDraft = localStorage.getItem(autoSaveKey);
    let draftData: Partial<BookingFormData> = {};

    if (savedDraft) {
      try {
        draftData = JSON.parse(savedDraft);
      } catch (error) {
        console.warn('Failed to parse saved booking draft:', error);
      }
    }

    setFormData(prev => ({
      ...prev,
      ...draftData,
      ...(initialService && {
        serviceInfo: {
          ...(prev.serviceInfo || {}),
          ...(draftData.serviceInfo || {}),
          serviceType: initialService as any,
        },
      }),
    }));
  }, [initialService, autoSaveKey]);

  // Auto-save draft
  useEffect(() => {
    if (!hasInteracted) return;

    const timeoutId = setTimeout(() => {
      localStorage.setItem(autoSaveKey, JSON.stringify(formData));
    }, 1000); // Debounce auto-save

    return () => clearTimeout(timeoutId);
  }, [formData, autoSaveKey, hasInteracted]);

  // Calculate estimated price
  useEffect(() => {
    if (
      formData.serviceInfo?.serviceType &&
      (formData.serviceInfo?.roomCount || formData.serviceInfo?.squareFootage)
    ) {
      const price = calculateEstimatedPrice(formData.serviceInfo as any);
      setEstimatedPrice(price);
    } else {
      setEstimatedPrice(0);
    }
  }, [
    formData.serviceInfo?.serviceType,
    formData.serviceInfo?.roomCount,
    formData.serviceInfo?.squareFootage,
    formData.serviceInfo?.urgency,
  ]);

  // ============================================================================
  // Handlers
  // ============================================================================

  const handleChange = (field: string, value: any) => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }

    setFormData(prev => {
      const keys = field.split('.');
      const newData = { ...prev };
      let current: any = newData;

      for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        current[key] = { ...current[key] };
        current = current[key];
      }

      current[keys[keys.length - 1]] = value;
      return newData;
    });

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateCurrentStep = (): boolean => {
    const validation = validateBookingForm(formData);
    setErrors(validation.errors);
    setWarnings(validation.warnings);

    // Check which fields are required for current step
    let requiredFields: string[] = [];

    if (currentStep === 1) {
      requiredFields = [
        'customerInfo.firstName',
        'customerInfo.lastName',
        'customerInfo.email',
        'customerInfo.phone',
      ];
    } else if (currentStep === 2) {
      requiredFields = [
        'customerInfo.address.street',
        'customerInfo.address.city',
        'customerInfo.address.state',
        'customerInfo.address.zipCode',
      ];
    } else if (currentStep === 3) {
      requiredFields = [
        'serviceInfo.serviceType',
        'serviceInfo.preferredDate',
        'serviceInfo.preferredTime',
      ];
    }

    // Check if all required fields for current step are valid
    const stepErrors = requiredFields.filter(field => validation.errors[field]);
    return stepErrors.length === 0;
  };

  const handleNextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateBookingForm(formData);
    setErrors(validation.errors);
    setWarnings(validation.warnings);

    if (!validation.isValid) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await bookingApi.submitBooking(formData as BookingFormData, {
        includeUTMParams: true,
      });

      // Success!
      toast.success(response.message);

      // Track conversion (Google Analytics)
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'conversion', {
          send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
          value: response.estimatedPrice,
          currency: 'USD',
          transaction_id: response.confirmationNumber,
        });
      }

      // Clear saved draft
      localStorage.removeItem(autoSaveKey);

      // Reset form
      setFormData(initialFormData);
      setHasInteracted(false);
      setCurrentStep(1);

      // Call success callback
      if (onSuccess) {
        onSuccess(response);
      } else {
        // Redirect to thank you page with booking details
        router.push(
          `/booking-confirmation?id=${response.confirmationNumber}&price=${response.estimatedPrice}`
        );
      }
    } catch (error: any) {
      console.error('Booking submission error:', error);

      const errorMessage =
        error.message || 'Failed to submit booking. Please try again or call us at (713) 730-2782.';
      toast.error(errorMessage);

      if (error.details) {
        // Set field-specific errors
        const fieldErrors: Record<string, string> = {};
        error.details.forEach((detail: { field: string; message: string }) => {
          fieldErrors[detail.field] = detail.message;
        });
        setErrors(fieldErrors);
      }

      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneCall = () => {
    window.location.href = 'tel:7137302782';
  };

  // ============================================================================
  // Render Progress Indicator
  // ============================================================================

  const renderProgressBar = () => {
    if (isCompact) return null;

    const progress = (currentStep / totalSteps) * 100;
    const stepNames = ['Personal Info', 'Address', 'Service Details', 'Review'];

    return (
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {stepNames.map((name, index) => (
            <div
              key={index}
              className={cn(
                'text-sm font-medium',
                currentStep > index + 1 && 'text-green-600',
                currentStep === index + 1 && 'text-blue-600',
                currentStep < index + 1 && 'text-gray-400'
              )}
            >
              {name}
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  };

  // ============================================================================
  // Render Form Fields
  // ============================================================================

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Personal Information</h3>
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput
          label="First Name"
          name="firstName"
          value={formData.customerInfo?.firstName || ''}
          onChange={value => handleChange('customerInfo.firstName', value)}
          error={errors['customerInfo.firstName']}
          required
          placeholder="John"
          disabled={isSubmitting}
        />
        <FormInput
          label="Last Name"
          name="lastName"
          value={formData.customerInfo?.lastName || ''}
          onChange={value => handleChange('customerInfo.lastName', value)}
          error={errors['customerInfo.lastName']}
          required
          placeholder="Doe"
          disabled={isSubmitting}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput
          label="Email Address"
          name="email"
          type="email"
          value={formData.customerInfo?.email || ''}
          onChange={value => handleChange('customerInfo.email', value)}
          error={errors['customerInfo.email']}
          required
          placeholder="john@example.com"
          disabled={isSubmitting}
        />
        <FormPhoneInput
          label="Phone Number"
          name="phone"
          value={formData.customerInfo?.phone || ''}
          onChange={value => handleChange('customerInfo.phone', value)}
          error={errors['customerInfo.phone']}
          required
          placeholder="(713) 555-0123"
          disabled={isSubmitting}
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Service Address</h3>
      <FormInput
        label="Street Address"
        name="street"
        value={formData.customerInfo?.address?.street || ''}
        onChange={value => handleChange('customerInfo.address.street', value)}
        error={errors['customerInfo.address.street']}
        required
        placeholder="123 Main St"
        disabled={isSubmitting}
      />
      <div className="grid gap-6 md:grid-cols-3">
        <FormInput
          label="City"
          name="city"
          value={formData.customerInfo?.address?.city || ''}
          onChange={value => handleChange('customerInfo.address.city', value)}
          error={errors['customerInfo.address.city']}
          required
          placeholder="Houston"
          disabled={isSubmitting}
        />
        <FormInput
          label="State"
          name="state"
          value={formData.customerInfo?.address?.state || ''}
          onChange={value => handleChange('customerInfo.address.state', value)}
          error={errors['customerInfo.address.state']}
          required
          placeholder="TX"
          maxLength={2}
          disabled={isSubmitting}
        />
        <FormZipInput
          label="ZIP Code"
          name="zipCode"
          value={formData.customerInfo?.address?.zipCode || ''}
          onChange={value => handleChange('customerInfo.address.zipCode', value)}
          error={errors['customerInfo.address.zipCode']}
          required
          placeholder="77001"
          disabled={isSubmitting}
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Service Details</h3>
      <FormSelect
        label="Service Type"
        name="serviceType"
        value={formData.serviceInfo?.serviceType || ''}
        onChange={value => handleChange('serviceInfo.serviceType', value)}
        options={serviceOptions}
        error={errors['serviceInfo.serviceType']}
        required
        disabled={isSubmitting}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput
          label="Number of Rooms (optional)"
          name="roomCount"
          type="number"
          value={formData.serviceInfo?.roomCount?.toString() || ''}
          onChange={value => handleChange('serviceInfo.roomCount', value ? parseInt(value) : undefined)}
          error={errors['serviceInfo.roomCount']}
          placeholder="3"
          min={1}
          max={20}
          disabled={isSubmitting}
        />
        <FormInput
          label="Square Footage (optional)"
          name="squareFootage"
          type="number"
          value={formData.serviceInfo?.squareFootage?.toString() || ''}
          onChange={value =>
            handleChange('serviceInfo.squareFootage', value ? parseInt(value) : undefined)
          }
          error={errors['serviceInfo.squareFootage']}
          placeholder="1500"
          min={100}
          max={10000}
          disabled={isSubmitting}
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <FormInput
          label="Preferred Date"
          name="preferredDate"
          type="date"
          value={formData.serviceInfo?.preferredDate || ''}
          onChange={value => handleChange('serviceInfo.preferredDate', value)}
          error={errors['serviceInfo.preferredDate']}
          required
          min={new Date().toISOString().split('T')[0]}
          disabled={isSubmitting}
        />
        <FormSelect
          label="Preferred Time"
          name="preferredTime"
          value={formData.serviceInfo?.preferredTime || ''}
          onChange={value => handleChange('serviceInfo.preferredTime', value)}
          options={timeSlotOptions}
          error={errors['serviceInfo.preferredTime']}
          required
          disabled={isSubmitting}
        />
      </div>
      <FormSelect
        label="Urgency"
        name="urgency"
        value={formData.serviceInfo?.urgency || 'standard'}
        onChange={value => handleChange('serviceInfo.urgency', value)}
        options={urgencyOptions}
        disabled={isSubmitting}
      />
      {warnings['serviceInfo.urgency'] && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">{warnings['serviceInfo.urgency']}</p>
        </div>
      )}
      <FormTextarea
        label="Additional Notes (optional)"
        name="notes"
        value={formData.notes || ''}
        onChange={value => handleChange('notes', value)}
        error={errors['notes']}
        placeholder="Any specific requirements or concerns..."
        maxLength={500}
        rows={3}
        disabled={isSubmitting}
      />
      <FormSelect
        label="How did you hear about us?"
        name="referralSource"
        value={formData.referralSource || ''}
        onChange={value => handleChange('referralSource', value)}
        options={referralOptions}
        disabled={isSubmitting}
      />
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Review Your Booking</h3>

      <div className="bg-gray-50 p-6 rounded-lg space-y-4">
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Customer Information</h4>
          <p className="text-sm text-gray-600">
            {formData.customerInfo?.firstName} {formData.customerInfo?.lastName}
          </p>
          <p className="text-sm text-gray-600">{formData.customerInfo?.email}</p>
          <p className="text-sm text-gray-600">{formData.customerInfo?.phone}</p>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Service Address</h4>
          <p className="text-sm text-gray-600">{formData.customerInfo?.address?.street}</p>
          <p className="text-sm text-gray-600">
            {formData.customerInfo?.address?.city}, {formData.customerInfo?.address?.state}{' '}
            {formData.customerInfo?.address?.zipCode}
          </p>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-2">Service Details</h4>
          <p className="text-sm text-gray-600">
            {formatServiceType(formData.serviceInfo?.serviceType || '')}
          </p>
          {formData.serviceInfo?.roomCount && (
            <p className="text-sm text-gray-600">{formData.serviceInfo.roomCount} room(s)</p>
          )}
          {formData.serviceInfo?.squareFootage && (
            <p className="text-sm text-gray-600">{formData.serviceInfo.squareFootage} sq ft</p>
          )}
          <p className="text-sm text-gray-600">
            {new Date(formData.serviceInfo?.preferredDate || '').toLocaleDateString()} -{' '}
            {formatTimeSlot(formData.serviceInfo?.preferredTime || '')}
          </p>
          <p className="text-sm text-gray-600">
            {formatUrgency(formData.serviceInfo?.urgency || 'standard')}
          </p>
        </div>

        {estimatedPrice > 0 && (
          <div className="pt-4 border-t">
            <div className="flex justify-between items-center">
              <h4 className="font-medium text-gray-700">Estimated Price</h4>
              <p className="text-2xl font-bold text-blue-600">${estimatedPrice}</p>
            </div>
            <p className="text-xs text-gray-500 mt-1">Final price may vary based on actual conditions</p>
          </div>
        )}
      </div>
    </div>
  );

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <div className={cn('w-full', className)}>
      {!isCompact && renderProgressBar()}

      <form onSubmit={handleSubmit} className="space-y-8">
        {(currentStep === 1 || isCompact) && renderStep1()}
        {(currentStep === 2 || isCompact) && renderStep2()}
        {(currentStep === 3 || isCompact) && renderStep3()}
        {currentStep === 4 && !isCompact && renderStep4()}

        {/* Navigation Buttons */}
        <div className="flex gap-4 pt-6 border-t">
          {currentStep > 1 && !isCompact && (
            <Button type="button" variant="outline" onClick={handlePrevStep} disabled={isSubmitting}>
              Previous
            </Button>
          )}

          {currentStep < totalSteps && !isCompact ? (
            <Button type="button" onClick={handleNextStep} disabled={isSubmitting} className="flex-1">
              Next Step
            </Button>
          ) : (
            <Button
              type="submit"
              loading={isSubmitting}
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Submitting...' : isCompact ? 'Get Free Quote' : 'Confirm Booking'}
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            onClick={handlePhoneCall}
            disabled={isSubmitting}
          >
            Call (713) 730-2782
          </Button>
        </div>
      </form>
    </div>
  );
}
