// src/components/forms/contact-form.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormInput } from '@/components/forms/form-input';
import { FormPhoneInput } from '@/components/forms/form-phone-input';
import { FormSelect } from '@/components/forms/form-select';
import { FormZipInput } from '@/components/forms/form-zip-input';
import { FormRadioGroup } from '@/components/forms/form-radio-group';
import { FormTextarea } from '@/components/forms/form-textarea';
import { contactFormSchema, type ContactFormData } from '@/lib/validations/contact';
import { cn } from '@/lib/utils';
import { analytics } from '@/lib/analytics';

interface ContactFormProps {
  variant?: 'full' | 'compact' | 'modal';
  initialService?: string;
  onSuccess?: (data: ContactFormData) => void;
  onError?: (error: string) => void;
  className?: string;
}

// Form options
const serviceOptions = [
  { value: '', label: 'Select a service' },
  { value: 'residential', label: 'Residential Cleaning' },
  { value: 'commercial', label: 'Commercial Cleaning' },
  { value: 'deep-cleaning', label: 'Deep Cleaning' },
  { value: 'post-construction', label: 'Post Construction' },
  { value: 'carpet-cleaning', label: 'Carpet Cleaning' },
  { value: 'window-cleaning', label: 'Window Cleaning' },
  { value: 'other', label: 'Other / Custom' },
];

const contactMethods = [
  { value: 'phone', label: 'Phone Call' },
  { value: 'email', label: 'Email' },
  { value: 'text', label: 'Text Message' },
];

const hearAboutOptions = [
  { value: '', label: 'Select one...' },
  { value: 'google', label: 'Google Search' },
  { value: 'social-media', label: 'Social Media' },
  { value: 'referral', label: 'Friend/Family Referral' },
  { value: 'flyer', label: 'Flyer/Advertisement' },
  { value: 'return-customer', label: 'Returning Customer' },
  { value: 'other', label: 'Other' },
];

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  zipCode: '',
  preferredContact: 'phone',
  message: '',
  hearAbout: '',
};

export function ContactForm({ 
  variant = 'full', 
  initialService, 
  onSuccess, 
  onError, 
  className 
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isServiceAreaValid, setIsServiceAreaValid] = useState<boolean | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  // Auto-save key for draft recovery
  const autoSaveKey = `contact-form-draft-${variant}`;

  // Initialize form data
  useEffect(() => {
    // Load from URL params or props
    const serviceFromUrl = searchParams?.get('service') || initialService;
    
    // Load saved draft
    const savedDraft = localStorage.getItem(autoSaveKey);
    let draftData: Partial<ContactFormData> = {};
    
    if (savedDraft) {
      try {
        draftData = JSON.parse(savedDraft);
      } catch (error) {
        console.warn('Failed to parse saved form draft:', error);
      }
    }

    setFormData(prev => ({
      ...prev,
      ...draftData,
      ...(serviceFromUrl && { service: serviceFromUrl }),
    }));

    // Track form view
    analytics.track('contact_form_viewed', { variant });
  }, [initialService, searchParams, autoSaveKey, variant]);

  // Auto-save draft
  useEffect(() => {
    if (!hasInteracted) return;

    const timeoutId = setTimeout(() => {
      localStorage.setItem(autoSaveKey, JSON.stringify(formData));
    }, 1000); // Debounce auto-save

    return () => clearTimeout(timeoutId);
  }, [formData, autoSaveKey, hasInteracted]);

  // Handle input changes
  const handleChange = (name: keyof ContactFormData, value: string) => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }

    // Track field interactions
    analytics.track('contact_form_field_interaction', { 
      field: name, 
      variant,
      has_value: value.length > 0
    });
  };

  // Handle ZIP code validation
  const handleZipValidation = (zipCode: string, isValid: boolean, inServiceArea: boolean) => {
    setIsServiceAreaValid(isValid ? inServiceArea : null);
    
    if (isValid) {
      analytics.track('contact_form_zip_validated', { 
        zip_code: zipCode,
        in_service_area: inServiceArea,
        variant
      });
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    try {
      contactFormSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error: any) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      
      error.errors?.forEach((err: any) => {
        const field = err.path[0] as keyof ContactFormData;
        fieldErrors[field] = err.message;
      });
      
      setErrors(fieldErrors);
      return false;
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      analytics.track('contact_form_validation_error', { 
        errors: Object.keys(errors),
        variant
      });
      return;
    }

    if (isServiceAreaValid === false) {
      toast.error('Sorry, we don\'t currently serve your area. Please call us to discuss options.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      analytics.track('contact_form_submit_started', { variant });

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'contact_form',
          variant,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server error: ${response.status}`);
      }

      const result = await response.json();
      
      // Success handling
      toast.success('Thank you! We\'ll contact you within 24 hours.');
      
      analytics.track('contact_form_submit_success', { 
        service: formData.service,
        preferred_contact: formData.preferredContact,
        zip_code: formData.zipCode,
        variant
      });

      // Clear saved draft
      localStorage.removeItem(autoSaveKey);
      
      // Reset form
      setFormData(initialFormData);
      setHasInteracted(false);

      // Call success callback
      if (onSuccess) {
        onSuccess(formData);
      } else if (variant === 'modal') {
        // Close modal or redirect
        router.push('/thank-you');
      }

    } catch (error: any) {
      console.error('Contact form submission error:', error);
      
      const errorMessage = error.message || 'Failed to submit form. Please try again.';
      toast.error(errorMessage);
      
      analytics.track('contact_form_submit_error', { 
        error: errorMessage,
        variant
      });

      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle phone call button
  const handlePhoneCall = () => {
    analytics.track('contact_form_phone_clicked', { variant });
    window.location.href = 'tel:7137302782';
  };

  const isCompact = variant === 'compact';
  const isModal = variant === 'modal';

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name and Email Row */}
        <div className={cn(
          "grid gap-6",
          !isCompact && "md:grid-cols-2"
        )}>
          <FormInput
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={(value) => handleChange('name', value)}
            error={errors.name}
            required
            placeholder="Enter your full name"
            disabled={isSubmitting}
          />
          
          <FormInput
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={(value) => handleChange('email', value)}
            error={errors.email}
            required
            placeholder="your@email.com"
            disabled={isSubmitting}
          />
        </div>

        {/* Phone and Service Row */}
        <div className={cn(
          "grid gap-6",
          !isCompact && "md:grid-cols-2"
        )}>
          <FormPhoneInput
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={(value) => handleChange('phone', value)}
            error={errors.phone}
            required
            placeholder="(713) 555-0123"
            disabled={isSubmitting}
          />
          
          <FormSelect
            label="Service Needed"
            name="service"
            value={formData.service}
            onChange={(value) => handleChange('service', value)}
            options={serviceOptions}
            error={errors.service}
            required
            disabled={isSubmitting}
          />
        </div>

        {/* ZIP Code */}
        <FormZipInput
          label="ZIP Code"
          name="zipCode"
          value={formData.zipCode}
          onChange={(value) => handleChange('zipCode', value)}
          onValidation={handleZipValidation}
          error={errors.zipCode}
          required
          placeholder="77493"
          helpText="We'll check if we serve your area"
          disabled={isSubmitting}
        />

        {/* Preferred Contact Method */}
        {!isCompact && (
          <FormRadioGroup
            label="Preferred Contact Method"
            name="preferredContact"
            value={formData.preferredContact}
            onChange={(value) => handleChange('preferredContact', value)}
            options={contactMethods}
            orientation="horizontal"
            disabled={isSubmitting}
          />
        )}

        {/* Message */}
        {!isCompact && (
          <FormTextarea
            label="Message (Optional)"
            name="message"
            value={formData.message}
            onChange={(value) => handleChange('message', value)}
            placeholder="Tell us about your cleaning needs..."
            maxLength={500}
            rows={4}
            disabled={isSubmitting}
          />
        )}

        {/* How did you hear about us */}
        {!isCompact && (
          <FormSelect
            label="How did you hear about us?"
            name="hearAbout"
            value={formData.hearAbout}
            onChange={(value) => handleChange('hearAbout', value)}
            options={hearAboutOptions}
            disabled={isSubmitting}
          />
        )}

        {/* Submit Buttons */}
        <div className={cn(
          "flex gap-4",
          isModal ? "flex-col" : "flex-col sm:flex-row"
        )}>
          <Button 
            type="submit" 
            loading={isSubmitting}
            disabled={isServiceAreaValid === false}
            className="flex-1"
          >
            {isSubmitting ? 'Sending...' : 'Get Free Quote'}
          </Button>
          
          <Button 
            type="button" 
            variant="outline"
            onClick={handlePhoneCall}
            disabled={isSubmitting}
            className={cn("flex-1", isModal && "order-first")}
          >
            Call (713) 730-2782
          </Button>
        </div>

        {/* Service Area Warning */}
        {isServiceAreaValid === false && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              We don't currently serve your area, but we're expanding! 
              Please call us at{' '}
              <button
                type="button"
                onClick={handlePhoneCall}
                className="font-medium underline hover:no-underline"
              >
                (713) 730-2782
              </button>
              {' '}to discuss options.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}