// src/lib/utils/pricing.ts
import { Service, ServiceAddOn, PricingEstimate } from '@/types/booking';

export interface PricingInput {
  rooms?: number;
  sqft?: number;
  pieces?: number;
  hours?: number;
}

export function calculateServicePrice(
  service: Service,
  input: PricingInput = {}
): number {
  const { basePrice, pricingUnit } = service;
  
  switch (pricingUnit) {
    case 'room':
      return basePrice * (input.rooms || 1);
    case 'sqft':
      return basePrice * (input.sqft || 1000);
    case 'piece':
      return basePrice * (input.pieces || 1);
    case 'hour':
      return basePrice * (input.hours || 1);
    case 'fixed':
    default:
      return basePrice;
  }
}

export function calculatePricingEstimate(
  services: Service[],
  selectedServiceIds: string[],
  selectedAddOnIds: string[],
  addOns: ServiceAddOn[],
  input: PricingInput = {}
): PricingEstimate {
  const selectedServices = services.filter(s => selectedServiceIds.includes(s.id));
  const selectedAddOnsData = addOns.filter(a => selectedAddOnIds.includes(a.id));
  
  const subtotal = selectedServices.reduce(
    (sum, service) => sum + calculateServicePrice(service, input),
    0
  );
  
  const addOnTotal = selectedAddOnsData.reduce(
    (sum, addOn) => sum + addOn.price,
    0
  );
  
  const total = subtotal + addOnTotal;
  
  return {
    subtotal,
    addOns: addOnTotal,
    total,
    disclaimer: 'Pricing is estimated based on typical requirements. Final pricing will be confirmed after service assessment.'
  };
}

export function getServiceBundles(
  services: Service[],
  selectedServiceIds: string[]
): Service[][] {
  // Define common bundle patterns
  const bundlePatterns = [
    ['house-cleaning', 'carpet-cleaning', 'window-cleaning'],
    ['deep-cleaning', 'move-out-cleaning'],
    ['office-cleaning', 'sanitization'],
    ['post-construction', 'deep-cleaning']
  ];
  
  const suggestions: Service[][] = [];
  
  bundlePatterns.forEach(pattern => {
    const hasSelected = pattern.some(id => selectedServiceIds.includes(id));
    const missingServices = pattern.filter(id => !selectedServiceIds.includes(id));
    
    if (hasSelected && missingServices.length > 0) {
      const bundleServices = services.filter(s => missingServices.includes(s.id));
      if (bundleServices.length > 0) {
        suggestions.push(bundleServices);
      }
    }
  });
  
  return suggestions.slice(0, 2); // Return top 2 suggestions
}