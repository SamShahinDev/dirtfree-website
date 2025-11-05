// src/components/forms/newsletter-signup.tsx
'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { FormInput } from '@/components/forms/form-input';
import { FormCheckbox } from '@/components/forms/form-checkbox';
import { CheckCircle, X, Mail, Gift, Shield } from 'lucide-react';

interface NewsletterSignupProps {
  variant?: 'inline' | 'modal' | 'sidebar' | 'footer';
  showInterests?: boolean;
  title?: string;
  description?: string;
  incentive?: string;
  className?: string;
  onClose?: () => void;
  onSuccess?: () => void;
}

interface FormData {
  email: string;
  interests: Record<string, boolean>;
  gdprConsent: boolean;
  marketingConsent: boolean;
}

const INTEREST_OPTIONS = [
  { 
    value: 'carpet-tips', 
    label: 'Carpet Care Tips',
    description: 'Weekly tips to keep your carpets looking fresh'
  },
  { 
    value: 'promotions', 
    label: 'Special Offers & Discounts',
    description: 'Exclusive deals and seasonal promotions'
  },
  { 
    value: 'seasonal', 
    label: 'Seasonal Cleaning Reminders',
    description: 'Perfect timing for deep cleaning services'
  },
  { 
    value: 'new-services', 
    label: 'New Service Announcements',
    description: 'Be first to know about our latest offerings'
  }
];

const NewsletterSignup: React.FC<NewsletterSignupProps> = ({
  variant = 'inline',
  showInterests = false,
  title,
  description,
  incentive,
  className,
  onClose,
  onSuccess
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    email: '',
    interests: {},
    gdprConsent: false,
    marketingConsent: variant === 'modal' // Auto-check for modal variant
  });

  const handleInputChange = (name: string, value: string | boolean) => {
    if (name.startsWith('interests.')) {
      const interest = name.replace('interests.', '');
      setFormData(prev => ({
        ...prev,
        interests: {
          ...prev.interests,
          [interest]: value as boolean
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!formData.email) {
      setError('Email address is required');
      return;
    }

    if (!formData.gdprConsent) {
      setError('Please accept our privacy policy to continue');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          interests: Object.keys(formData.interests).filter(
            key => formData.interests[key]
          ),
          marketingConsent: formData.marketingConsent,
          source: variant,
          incentive: incentive || null
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to subscribe');
      }

      setIsSubmitted(true);
      
      // Track conversion
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'newsletter_signup', {
          event_category: 'engagement',
          event_label: variant,
          value: incentive ? 1 : 0
        });
      }

      // Call success callback
      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success state
  if (isSubmitted) {
    return (
      <div className={cn(
        "text-center p-6",
        variant === 'modal' && "bg-white rounded-lg",
        className
      )}>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {incentive ? "You're All Set!" : "Successfully Subscribed!"}
            </h3>
            <p className="text-gray-600">
              {incentive 
                ? "Check your email for your discount code and carpet care guide."
                : "Thank you for subscribing! Check your email to confirm your subscription."
              }
            </p>
          </div>

          {variant === 'modal' && (
            <Button onClick={onClose} variant="outline">
              Close
            </Button>
          )}
        </div>
      </div>
    );
  }

  // Render based on variant
  const renderContent = () => {
    switch (variant) {
      case 'modal':
        return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full mx-4 relative max-h-[90vh] overflow-y-auto">
              {onClose && (
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              
              <div className="p-8">
                <div className="flex items-center space-x-2 mb-4">
                  <Gift className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-900">
                    {title || "Wait! Get 15% Off Your First Service"}
                  </h2>
                </div>
                
                <p className="text-gray-600 mb-6">
                  {description || "Enter your email to receive your discount code and carpet care guide."}
                </p>

                {renderForm()}
              </div>
            </div>
          </div>
        );

      case 'sidebar':
        return (
          <div className={cn(
            "bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200",
            className
          )}>
            <div className="flex items-start space-x-3 mb-4">
              <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {title || "Stay Updated"}
                </h3>
                <p className="text-sm text-gray-600">
                  {description || "Get tips, offers, and cleaning reminders."}
                </p>
              </div>
            </div>
            
            {renderForm()}
          </div>
        );

      case 'footer':
        return (
          <div className={cn("text-center sm:text-left", className)}>
            <h3 className="font-semibold text-white mb-2">
              {title || "Newsletter"}
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              {description || "Get carpet care tips and exclusive offers delivered to your inbox."}
            </p>
            
            {renderForm()}
          </div>
        );

      default: // inline
        return (
          <div className={cn(
            "bg-blue-50 p-6 rounded-lg border border-blue-200",
            className
          )}>
            <div className="flex items-start space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {title || "Get Carpet Care Tips & Special Offers"}
                </h3>
                <p className="text-gray-600">
                  {description || "Join 500+ Houston homeowners getting cleaning tips and exclusive discounts."}
                </p>
              </div>
            </div>
            
            {renderForm()}
          </div>
        );
    }
  };

  const renderForm = () => (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email Input */}
      <div className={cn(
        variant === 'inline' && "flex flex-col sm:flex-row gap-3",
        variant === 'footer' && "flex flex-col sm:flex-row gap-3"
      )}>
        <div className="flex-1">
          <FormInput
            name="email"
            type="email"
            value={formData.email}
            onChange={(value) => handleInputChange('email', value)}
            placeholder="Enter your email address"
            className={cn(
              variant === 'footer' && "bg-white/10 border-white/20 text-white placeholder:text-gray-300"
            )}
            required
          />
        </div>
        
        {(variant === 'inline' || variant === 'footer') && !showInterests && (
          <Button 
            type="submit" 
            loading={isSubmitting}
            className="whitespace-nowrap"
          >
            Subscribe
          </Button>
        )}
      </div>

      {/* Interest Selection */}
      {showInterests && (
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">
            What interests you? (Optional)
          </p>
          <div className="grid grid-cols-1 gap-2">
            {INTEREST_OPTIONS.map(option => (
              <div key={option.value} className="space-y-1">
                <FormCheckbox
                  name={`interests.${option.value}`}
                  checked={formData.interests[option.value] || false}
                  onChange={(checked) => handleInputChange(`interests.${option.value}`, checked)}
                  label={option.label}
                />
                <p className="text-xs text-gray-500 ml-6">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal-specific interests */}
      {variant === 'modal' && (
        <div className="space-y-2">
          <FormCheckbox
            name="marketingConsent"
            checked={formData.marketingConsent}
            onChange={(checked) => handleInputChange('marketingConsent', checked)}
            label="Send me special offers (recommended)"
          />
          <FormCheckbox
            name="interests.carpet-tips"
            checked={formData.interests['carpet-tips'] || false}
            onChange={(checked) => handleInputChange('interests.carpet-tips', checked)}
            label="Send me carpet care tips"
          />
        </div>
      )}

      {/* GDPR Compliance */}
      <div className="space-y-3">
        <FormCheckbox
          name="gdprConsent"
          checked={formData.gdprConsent}
          onChange={(checked) => handleInputChange('gdprConsent', checked)}
          label={
            <span className="text-xs">
              I agree to receive emails and accept the{' '}
              <a href="/privacy" className="text-blue-600 hover:text-blue-800 underline">
                Privacy Policy
              </a>
              <span className="text-red-500 ml-1">*</span>
            </span>
          }
          required
        />
        
        <div className="flex items-start space-x-2">
          <Shield className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-gray-500">
            We respect your privacy. Unsubscribe at any time. 
            {variant === 'modal' && incentive && (
              <span className="block mt-1 text-gray-600">
                * New customers only. Cannot combine with other offers.
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Submit Button (for variants that don't have inline button) */}
      {(variant === 'modal' || variant === 'sidebar' || showInterests) && (
        <Button 
          type="submit" 
          loading={isSubmitting}
          className="w-full"
        >
          {variant === 'modal' && incentive 
            ? "Get My 15% Discount" 
            : "Subscribe to Newsletter"
          }
        </Button>
      )}

      {/* Error Message */}
      {error && (
        <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
          {error}
        </div>
      )}
    </form>
  );

  return renderContent();
};

export default NewsletterSignup;