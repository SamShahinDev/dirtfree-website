// src/data/services.ts
import { Service, ServiceAddOn, ServiceRequirement } from '@/types/booking';

export const serviceAddOns: ServiceAddOn[] = [
  {
    id: 'eco-products',
    name: 'Eco-Friendly Products',
    description: 'Use only environmentally safe cleaning products',
    price: 15,
    applicableServices: ['house-cleaning', 'deep-cleaning', 'office-cleaning']
  },
  {
    id: 'inside-fridge',
    name: 'Inside Fridge Cleaning',
    description: 'Deep clean inside refrigerator',
    price: 25,
    applicableServices: ['house-cleaning', 'deep-cleaning', 'move-out-cleaning']
  },
  {
    id: 'inside-oven',
    name: 'Inside Oven Cleaning',
    description: 'Deep clean inside oven',
    price: 30,
    applicableServices: ['house-cleaning', 'deep-cleaning', 'move-out-cleaning']
  },
  {
    id: 'garage-cleaning',
    name: 'Garage Cleaning',
    description: 'Include garage in cleaning service',
    price: 40,
    applicableServices: ['house-cleaning', 'deep-cleaning', 'move-out-cleaning']
  },
  {
    id: 'same-day',
    name: 'Same Day Service',
    description: 'Priority same-day scheduling',
    price: 50,
    required: false,
    applicableServices: ['house-cleaning', 'office-cleaning', 'sanitization']
  },
  {
    id: 'protective-equipment',
    name: 'PPE & Safety Gear',
    description: 'Enhanced protective equipment for construction cleanup',
    price: 35,
    required: true,
    applicableServices: ['post-construction']
  }
];

export const services: Service[] = [
  {
    id: 'house-cleaning',
    name: 'Standard House Cleaning',
    description: 'Regular cleaning including dusting, vacuuming, mopping, and bathroom cleaning',
    icon: '🏠',
    basePrice: 25,
    pricingUnit: 'room',
    estimatedDuration: 120,
    category: 'residential',
    addOns: ['eco-products', 'inside-fridge', 'inside-oven', 'garage-cleaning', 'same-day'],
    requirements: [
      {
        id: 'room-count',
        question: 'How many rooms need cleaning?',
        type: 'number',
        required: true,
        min: 1,
        max: 10
      }
    ]
  },
  {
    id: 'deep-cleaning',
    name: 'Deep Cleaning',
    description: 'Comprehensive cleaning including baseboards, light fixtures, inside appliances',
    icon: '✨',
    basePrice: 0.12,
    pricingUnit: 'sqft',
    estimatedDuration: 240,
    category: 'residential',
    addOns: ['eco-products', 'inside-fridge', 'inside-oven', 'garage-cleaning'],
    requirements: [
      {
        id: 'square-footage',
        question: 'What is the square footage?',
        type: 'number',
        required: true,
        min: 500,
        max: 5000
      }
    ]
  },
  {
    id: 'move-out-cleaning',
    name: 'Move-Out Cleaning',
    description: 'Complete cleaning for move-out including inside cabinets, appliances, and detailed cleaning',
    icon: '📦',
    basePrice: 0.15,
    pricingUnit: 'sqft',
    estimatedDuration: 300,
    category: 'residential',
    addOns: ['eco-products', 'inside-fridge', 'inside-oven', 'garage-cleaning'],
    requirements: [
      {
        id: 'square-footage',
        question: 'What is the square footage?',
        type: 'number',
        required: true
      }
    ]
  },
  {
    id: 'office-cleaning',
    name: 'Office Cleaning',
    description: 'Professional office cleaning including desks, common areas, and restrooms',
    icon: '🏢',
    basePrice: 35,
    pricingUnit: 'hour',
    estimatedDuration: 180,
    category: 'commercial',
    addOns: ['eco-products', 'same-day'],
    requirements: [
      {
        id: 'office-hours',
        question: 'How many hours of cleaning needed?',
        type: 'number',
        required: true,
        min: 1,
        max: 8
      }
    ]
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    description: 'Professional carpet cleaning with steam cleaning and stain removal',
    icon: '🧽',
    basePrice: 35,
    pricingUnit: 'room',
    estimatedDuration: 90,
    category: 'specialty',
    requirements: [
      {
        id: 'carpet-rooms',
        question: 'How many rooms have carpet?',
        type: 'number',
        required: true,
        min: 1,
        max: 10
      }
    ]
  },
  {
    id: 'window-cleaning',
    name: 'Window Cleaning',
    description: 'Interior and exterior window cleaning including screens and sills',
    icon: '🪟',
    basePrice: 8,
    pricingUnit: 'piece',
    estimatedDuration: 60,
    category: 'specialty',
    requirements: [
      {
        id: 'window-count',
        question: 'How many windows?',
        type: 'number',
        required: true,
        min: 1,
        max: 50
      }
    ]
  },
  {
    id: 'sanitization',
    name: 'Sanitization Service',
    description: 'EPA-approved disinfection service for high-touch surfaces',
    icon: '🦠',
    basePrice: 120,
    pricingUnit: 'fixed',
    estimatedDuration: 45,
    category: 'specialty',
    addOns: ['same-day']
  },
  {
    id: 'post-construction',
    name: 'Post-Construction Cleanup',
    description: 'Specialized cleanup after construction or renovation work',
    icon: '🚧',
    basePrice: 0.25,
    pricingUnit: 'sqft',
    estimatedDuration: 360,
    category: 'specialty',
    addOns: ['protective-equipment'],
    requirements: [
      {
        id: 'construction-sqft',
        question: 'Square footage of construction area?',
        type: 'number',
        required: true,
        min: 100,
        max: 10000
      }
    ]
  }
];

export interface ServiceRequirement {
  id: string;
  question: string;
  type: 'number' | 'select' | 'text' | 'boolean';
  required: boolean;
  min?: number;
  max?: number;
  options?: string[];
}