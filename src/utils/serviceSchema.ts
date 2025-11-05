// src/utils/serviceSchema.ts

import { ServiceData } from '../data/servicesData';

export interface ServiceSchemaProps {
  service: ServiceData;
  businessInfo: BusinessInfo;
}

export interface BusinessInfo {
  name: string;
  address: Address;
  phone: string;
  hours: BusinessHours[];
  rating: number;
  reviewCount: number;
  email?: string;
  website?: string;
  logo?: string;
  image?: string;
  priceRange?: string;
  foundingDate?: string;
  description?: string;
}

export interface Address {
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country?: string;
}

export interface BusinessHours {
  dayOfWeek: string[];
  opens: string;
  closes: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ReviewSchema {
  author: string;
  datePublished: string;
  description: string;
  name: string;
  reviewRating: {
    bestRating: number;
    ratingValue: number;
    worstRating: number;
  };
}

// Utility functions for data validation and formatting
export const formatBusinessHours = (hours: BusinessHours[]): string[] => {
  return hours.map(schedule => {
    const days = schedule.dayOfWeek.join(' ');
    return `${days} ${schedule.opens}-${schedule.closes}`;
  });
};

export const validateBusinessInfo = (businessInfo: BusinessInfo): boolean => {
  const required = ['name', 'address', 'phone'];
  return required.every(field => businessInfo[field as keyof BusinessInfo]);
};

export const validateServiceData = (service: ServiceData): boolean => {
  const required = ['title', 'description', 'price'];
  return required.every(field => service[field as keyof ServiceData]);
};

export const escapeJsonLd = (obj: any): string => {
  return JSON.stringify(obj, null, 2)
    .replace(/<\/script>/gi, '<\\/script>')
    .replace(/<!--/g, '\\u003c!--')
    .replace(/-->/g, '--\\u003e');
};

// Local Business Schema Generator
export const generateLocalBusinessSchema = (businessInfo: BusinessInfo) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessInfo.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessInfo.address.streetAddress,
      addressLocality: businessInfo.address.city,
      addressRegion: businessInfo.address.state,
      postalCode: businessInfo.address.zipCode,
      addressCountry: businessInfo.address.country || 'US'
    },
    telephone: businessInfo.phone,
    openingHoursSpecification: businessInfo.hours.map(schedule => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: schedule.dayOfWeek,
      opens: schedule.opens,
      closes: schedule.closes
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: businessInfo.rating,
      reviewCount: businessInfo.reviewCount,
      bestRating: 5,
      worstRating: 1
    },
    ...(businessInfo.email && { email: businessInfo.email }),
    ...(businessInfo.website && { url: businessInfo.website }),
    ...(businessInfo.logo && { logo: businessInfo.logo }),
    ...(businessInfo.image && { image: businessInfo.image }),
    ...(businessInfo.priceRange && { priceRange: businessInfo.priceRange }),
    ...(businessInfo.foundingDate && { foundingDate: businessInfo.foundingDate }),
    ...(businessInfo.description && { description: businessInfo.description })
  };

  return schema;
};

// Service Schema Generator
export const generateServiceSchema = (service: ServiceData, businessInfo: BusinessInfo) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: {
      '@type': 'LocalBusiness',
      name: businessInfo.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address.streetAddress,
        addressLocality: businessInfo.address.city,
        addressRegion: businessInfo.address.state,
        postalCode: businessInfo.address.zipCode,
        addressCountry: businessInfo.address.country || 'US'
      },
      telephone: businessInfo.phone
    },
    areaServed: {
      '@type': 'City',
      name: businessInfo.address.city
    },
    serviceType: service.category || 'Professional Service',
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        price: service.price.toString(),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock'
      }
    }),
    ...(service.duration && { duration: `PT${service.duration}M` }),
    ...(service.features && service.features.length > 0 && {
      additionalProperty: service.features.map(feature => ({
        '@type': 'PropertyValue',
        name: feature,
        value: true
      }))
    })
  };

  return schema;
};

// Review Schema Generator
export const generateReviewSchema = (reviews: ReviewSchema[], businessInfo: BusinessInfo) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: businessInfo.name,
    review: reviews.map(review => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author
      },
      datePublished: review.datePublished,
      description: review.description,
      name: review.name,
      reviewRating: {
        '@type': 'Rating',
        bestRating: review.reviewRating.bestRating,
        ratingValue: review.reviewRating.ratingValue,
        worstRating: review.reviewRating.worstRating
      }
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: businessInfo.rating,
      reviewCount: businessInfo.reviewCount,
      bestRating: 5,
      worstRating: 1
    }
  };

  return schema;
};

// FAQ Schema Generator
export const generateFAQSchema = (faqs: FAQItem[]) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return schema;
};

// Breadcrumb Schema Generator
export const generateBreadcrumbSchema = (breadcrumbs: Array<{name: string; url: string}>) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url
    }))
  };

  return schema;
};

// Professional Service Schema Generator (for specific service types)
export const generateProfessionalServiceSchema = (service: ServiceData, businessInfo: BusinessInfo) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: businessInfo.name,
    description: businessInfo.description || `Professional ${service.title} services`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: businessInfo.address.streetAddress,
      addressLocality: businessInfo.address.city,
      addressRegion: businessInfo.address.state,
      postalCode: businessInfo.address.zipCode,
      addressCountry: businessInfo.address.country || 'US'
    },
    telephone: businessInfo.phone,
    openingHoursSpecification: businessInfo.hours.map(schedule => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: schedule.dayOfWeek,
      opens: schedule.opens,
      closes: schedule.closes
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: businessInfo.rating,
      reviewCount: businessInfo.reviewCount,
      bestRating: 5,
      worstRating: 1
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: [{
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description
        }
      }]
    },
    ...(businessInfo.priceRange && { priceRange: businessInfo.priceRange })
  };

  return schema;
};

// Complete Schema Generator (combines multiple schemas)
export const generateCompleteServiceSchema = (props: ServiceSchemaProps, additionalData?: {
  faqs?: FAQItem[];
  reviews?: ReviewSchema[];
  breadcrumbs?: Array<{name: string; url: string}>;
}) => {
  const schemas = [];

  // Add Local Business Schema
  schemas.push(generateLocalBusinessSchema(props.businessInfo));

  // Add Service Schema
  schemas.push(generateServiceSchema(props.service, props.businessInfo));

  // Add Professional Service Schema for better categorization
  schemas.push(generateProfessionalServiceSchema(props.service, props.businessInfo));

  // Add FAQ Schema if provided
  if (additionalData?.faqs && additionalData.faqs.length > 0) {
    schemas.push(generateFAQSchema(additionalData.faqs));
  }

  // Add Review Schema if provided
  if (additionalData?.reviews && additionalData.reviews.length > 0) {
    schemas.push(generateReviewSchema(additionalData.reviews, props.businessInfo));
  }

  // Add Breadcrumb Schema if provided
  if (additionalData?.breadcrumbs && additionalData.breadcrumbs.length > 0) {
    schemas.push(generateBreadcrumbSchema(additionalData.breadcrumbs));
  }

  return schemas;
};

// Schema Validation Helper
export const validateSchema = (schema: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Check required @context and @type
  if (!schema['@context']) {
    errors.push('Missing @context property');
  }
  
  if (!schema['@type']) {
    errors.push('Missing @type property');
  }

  // Validate based on schema type
  if (schema['@type'] === 'LocalBusiness') {
    if (!schema.name) errors.push('LocalBusiness missing name');
    if (!schema.address) errors.push('LocalBusiness missing address');
    if (!schema.telephone) errors.push('LocalBusiness missing telephone');
  }

  if (schema['@type'] === 'Service') {
    if (!schema.name) errors.push('Service missing name');
    if (!schema.description) errors.push('Service missing description');
    if (!schema.provider) errors.push('Service missing provider');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Generate JSON-LD script tag
export const generateSchemaScript = (schemas: any | any[]): string => {
  const schemaData = Array.isArray(schemas) ? schemas : [schemas];
  
  // Validate all schemas
  for (const schema of schemaData) {
    const validation = validateSchema(schema);
    if (!validation.isValid) {
      console.warn('Schema validation errors:', validation.errors);
    }
  }

  const jsonLd = schemaData.length === 1 ? schemaData[0] : schemaData;
  
  return `<script type="application/ld+json">
${escapeJsonLd(jsonLd)}
</script>`;
};

// React Hook for Schema Generation
export const useServiceSchema = (props: ServiceSchemaProps, additionalData?: {
  faqs?: FAQItem[];
  reviews?: ReviewSchema[];
  breadcrumbs?: Array<{name: string; url: string}>;
}) => {
  const schemas = generateCompleteServiceSchema(props, additionalData);
  const scriptTag = generateSchemaScript(schemas);
  
  return {
    schemas,
    scriptTag,
    jsonLd: escapeJsonLd(schemas)
  };
};

// Export default configuration
export default {
  generateLocalBusinessSchema,
  generateServiceSchema,
  generateReviewSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateProfessionalServiceSchema,
  generateCompleteServiceSchema,
  generateSchemaScript,
  validateSchema,
  useServiceSchema
};