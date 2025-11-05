'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { Search, Printer, ChevronDown } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Types
interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
  popularity?: number
  keywords?: string[]
}

interface ServiceFAQProps {
  faqs: FAQ[]
  serviceTitle: string
  className?: string
  analyticsEnabled?: boolean
  defaultExpanded?: string[]
}

interface FAQItemProps {
  faq: FAQ
  isExpanded: boolean
  onToggle: () => void
  serviceTitle: string
  onAnalytics?: (faqId: string, action: 'expand' | 'collapse') => void
}

// Individual FAQ Item Component
const FAQItem: React.FC<FAQItemProps> = ({
  faq,
  isExpanded,
  onToggle,
  serviceTitle,
  onAnalytics
}) => {
  const handleToggle = useCallback(() => {
    onToggle()
    onAnalytics?.(faq.id, isExpanded ? 'collapse' : 'expand')
  }, [faq.id, isExpanded, onToggle, onAnalytics])

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleToggle()
    }
  }, [handleToggle])

  return (
    <div 
      className="border border-gray-200 rounded-lg mb-4 shadow-sm hover:shadow-md transition-shadow duration-200"
      itemScope
      itemType="https://schema.org/Question"
    >
      <button
        className={cn(
          "w-full px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset",
          "flex items-center justify-between gap-4 bg-white hover:bg-gray-50 rounded-t-lg",
          "min-h-[60px] touch-manipulation", // Minimum touch target
          isExpanded && "border-b border-gray-200"
        )}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isExpanded}
        aria-controls={`faq-answer-${faq.id}`}
        type="button"
      >
        <span 
          className="text-lg font-semibold text-gray-900 pr-4"
          itemProp="name"
        >
          {faq.question}
        </span>
        <ChevronDown 
          className={cn(
            "w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0",
            isExpanded && "transform rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
      
      <div
        id={`faq-answer-${faq.id}`}
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
        aria-hidden={!isExpanded}
        itemScope
        itemType="https://schema.org/Answer"
        itemProp="acceptedAnswer"
      >
        <div className="px-6 py-4 bg-gray-50 rounded-b-lg">
          <div 
            className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
            itemProp="text"
            dangerouslySetInnerHTML={{ __html: faq.answer }}
          />
        </div>
      </div>
    </div>
  )
}

// Print Styles Component
const PrintStyles: React.FC = () => (
  <style jsx>{`
    @media print {
      .faq-container {
        break-inside: avoid;
      }
      
      .faq-item {
        break-inside: avoid;
        margin-bottom: 1rem;
        border: 1px solid #000 !important;
      }
      
      .faq-question {
        background: white !important;
        border-bottom: 1px solid #000;
        padding: 0.5rem;
      }
      
      .faq-answer {
        max-height: none !important;
        opacity: 1 !important;
        background: white !important;
        padding: 0.5rem;
      }
      
      .faq-search,
      .faq-print-button {
        display: none !important;
      }
      
      .faq-chevron {
        display: none;
      }
    }
  `}</style>
)

// Main ServiceFAQ Component
export const ServiceFAQ: React.FC<ServiceFAQProps> = ({
  faqs = [],
  serviceTitle,
  className,
  analyticsEnabled = true,
  defaultExpanded = []
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(defaultExpanded)
  )

  // Filter FAQs based on search query
  const filteredFAQs = useMemo(() => {
    if (!searchQuery.trim()) return faqs

    const query = searchQuery.toLowerCase()
    return faqs.filter(faq => 
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.keywords?.some(keyword => keyword.toLowerCase().includes(query)) ||
      faq.category?.toLowerCase().includes(query)
    )
  }, [faqs, searchQuery])

  // Sort FAQs by popularity if available
  const sortedFAQs = useMemo(() => {
    return [...filteredFAQs].sort((a, b) => {
      if (a.popularity && b.popularity) {
        return b.popularity - a.popularity
      }
      return 0
    })
  }, [filteredFAQs])

  // Toggle individual FAQ
  const toggleFAQ = useCallback((faqId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(faqId)) {
        newSet.delete(faqId)
      } else {
        newSet.add(faqId)
      }
      return newSet
    })
  }, [])

  // Analytics tracking
  const handleAnalytics = useCallback((faqId: string, action: 'expand' | 'collapse') => {
    if (!analyticsEnabled) return

    // Track with your analytics service
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'faq_interaction', {
        event_category: 'FAQ',
        event_label: `${serviceTitle} - ${faqId}`,
        custom_parameter_1: action,
      })
    }

    // Track with other analytics services as needed
    if (typeof window !== 'undefined' && (window as any).analytics) {
      (window as any).analytics.track('FAQ Interaction', {
        faqId,
        action,
        serviceTitle,
        searchQuery: searchQuery || null
      })
    }
  }, [analyticsEnabled, serviceTitle, searchQuery])

  // Print functionality
  const handlePrint = useCallback(() => {
    // Expand all FAQs for printing
    const allFAQIds = new Set(sortedFAQs.map(faq => faq.id))
    setExpandedItems(allFAQIds)
    
    // Small delay to ensure expansion animation completes
    setTimeout(() => {
      window.print()
    }, 300)

    // Track print action
    if (analyticsEnabled && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'print_faq', {
        event_category: 'FAQ',
        event_label: serviceTitle,
      })
    }
  }, [sortedFAQs, serviceTitle, analyticsEnabled])

  // Keyboard navigation for search
  const handleSearchKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setSearchQuery('')
    }
  }, [])

  // Generate JSON-LD structured data
  const generateFAQSchema = useMemo(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "name": `${serviceTitle} - Frequently Asked Questions`,
      "mainEntity": sortedFAQs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer.replace(/<[^>]*>/g, '') // Strip HTML for schema
        }
      }))
    }

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData)
        }}
      />
    )
  }, [sortedFAQs, serviceTitle])

  if (!faqs.length) {
    return null
  }

  return (
    <>
      {generateFAQSchema}
      <PrintStyles />
      
      <section 
        className={cn("faq-container w-full max-w-4xl mx-auto", className)}
        aria-labelledby="faq-heading"
      >
        {/* Header */}
        <div className="mb-8">
          <h2 
            id="faq-heading"
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            {serviceTitle} - Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-lg">
            Find answers to common questions about our {serviceTitle.toLowerCase()} services.
          </p>
        </div>

        {/* Search and Controls */}
        <div className="faq-search flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="pl-10 py-3 text-lg"
              aria-label="Search FAQs"
            />
          </div>
          
          <Button
            onClick={handlePrint}
            variant="outline"
            className="faq-print-button flex items-center gap-2 px-4 py-3"
            aria-label="Print all FAQs"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print FAQs
          </Button>
        </div>

        {/* Results Summary */}
        {searchQuery && (
          <div className="mb-4 text-sm text-gray-600">
            {sortedFAQs.length} question{sortedFAQs.length !== 1 ? 's' : ''} found
            {sortedFAQs.length === 0 && (
              <span className="ml-2 text-gray-500">
                - Try different keywords or browse all questions
              </span>
            )}
          </div>
        )}

        {/* FAQ Items */}
        <div className="space-y-2" role="region" aria-live="polite">
          {sortedFAQs.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg mb-2">No matching questions found</p>
              <p className="text-sm">Try adjusting your search terms</p>
            </div>
          ) : (
            sortedFAQs.map((faq) => (
              <div key={faq.id} className="faq-item">
                <FAQItem
                  faq={faq}
                  isExpanded={expandedItems.has(faq.id)}
                  onToggle={() => toggleFAQ(faq.id)}
                  serviceTitle={serviceTitle}
                  onAnalytics={handleAnalytics}
                />
              </div>
            ))
          )}
        </div>

        {/* Load More or Contact CTA */}
        {sortedFAQs.length > 0 && (
          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Still have questions?
            </h3>
            <p className="text-blue-700 mb-4">
              Can't find what you're looking for? Our team is here to help.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Contact Our Team
            </Button>
          </div>
        )}
      </section>
    </>
  )
}

export default ServiceFAQ