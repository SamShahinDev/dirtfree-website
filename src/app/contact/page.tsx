'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Shield,
  Award,
  Users,
  Sparkles,
  Calendar,
  FileText,
  ThumbsUp,
  Home,
  Building2,
  Droplets,
  Sofa,
  PawPrint,
  CloudRain,
  Wind,
  Package,
  ChevronDown,
  ChevronUp,
  Send,
  User,
  Briefcase,
  DollarSign,
  Star,
  BadgeCheck,
  TrendingUp,
  Zap,
  Heart,
  Navigation,
  ArrowRight,
  HelpCircle,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    services: [] as string[],
    roomCount: '',
    squareFootage: '',
    concerns: '',
    preferredDate: '',
    heardFrom: '',
    additionalInfo: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Service options for form
  const serviceOptions = [
    { id: 'carpet', label: 'Carpet Cleaning', icon: Home },
    { id: 'tile', label: 'Tile & Grout Cleaning', icon: Droplets },
    { id: 'upholstery', label: 'Upholstery Cleaning', icon: Sofa },
    { id: 'pet', label: 'Pet Stain & Odor Removal', icon: PawPrint },
    { id: 'water', label: 'Water Damage Restoration', icon: CloudRain },
    { id: 'air', label: 'Air Duct Cleaning', icon: Wind },
    { id: 'rug', label: 'Area Rug Cleaning', icon: Package },
    { id: 'commercial', label: 'Commercial Cleaning', icon: Building2 }
  ];

  // Form validation
  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.address.trim()) {
      errors.address = 'Address is required';
    }

    if (!formData.city.trim()) {
      errors.city = 'City is required';
    }

    if (!formData.zip.trim()) {
      errors.zip = 'ZIP code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(formData.zip)) {
      errors.zip = 'Please enter a valid ZIP code';
    }

    if (formData.services.length === 0) {
      errors.services = 'Please select at least one service';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        services: [],
        roomCount: '',
        squareFootage: '',
        concerns: '',
        preferredDate: '',
        heardFrom: '',
        additionalInfo: ''
      });

      // Scroll to success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setSubmitError('There was an error submitting your request. Please call us at (713) 730-2782.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle service checkbox change
  const handleServiceChange = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  // FAQ data
  const faqs = [
    {
      question: "What's the best way to reach you?",
      answer: "For fastest service, call or text us at (713) 730-2782. We typically respond to calls immediately during business hours. You can also submit a quote request through our online form, and we'll get back to you within 2 hours during business hours. For non-urgent inquiries, email us at dirtfreecarpet@ymail.com."
    },
    {
      question: "What are your business hours?",
      answer: "We're open Monday-Friday 8:00 AM - 6:00 PM and Sunday 10:00 AM - 4:00 PM. We're closed on Saturdays. However, we offer 24/7 emergency service for water damage restoration because water damage can't wait. Call our regular number anytime for emergency water damage situations."
    },
    {
      question: "Do you offer emergency services?",
      answer: "Yes! We provide 24/7 emergency service for water damage restoration. Water damage requires immediate action to prevent mold growth, structural damage, and further loss. Call (713) 730-2782 anytime, day or night, for emergency water damage situations. For all other services, we schedule appointments during regular business hours."
    },
    {
      question: "How quickly can I get an appointment?",
      answer: "We can often schedule same-day or next-day service, depending on availability and your location. When you call, we'll find the earliest time that works for your schedule. For non-emergency services, most customers get appointments within 1-3 days. Emergency water damage service is available immediately, 24/7."
    },
    {
      question: "Do I need to be home for the free estimate?",
      answer: "For carpet and upholstery cleaning, we can often provide accurate quotes over the phone based on square footage and room count. For tile & grout, water damage, or commercial projects, we prefer to see the space in person to give you the most accurate quote. We'll work with your schedule to make it convenient."
    },
    {
      question: "Can I text you instead of calling?",
      answer: "Absolutely! Many of our customers prefer texting. Send us a text at (713) 730-2782 with your name, address, and the service you need. We'll text you back with next steps. Texting is great for sharing photos of the area you need cleaned or for quick questions."
    },
    {
      question: "What information do you need for a quote?",
      answer: "To provide an accurate quote, we need: your address/ZIP code, the service you're interested in, approximate square footage or number of rooms, and any specific concerns (stains, odors, water damage, etc.). The more details you provide, the more accurate we can make your quote. Use our quote request form to include all these details."
    },
    {
      question: "How do I describe what I need cleaned?",
      answer: "Don't worry about using technical terms. Just tell us what you see and what concerns you. For example: 'My living room carpet has pet stains' or 'Water leaked from upstairs bathroom.' If you're not sure what service you need, describe the problem and we'll recommend the right solution. Photos via text are also very helpful!"
    },
    {
      question: "Can I schedule service for a specific date and time?",
      answer: "Yes! We'll do our best to accommodate your preferred date and time. When you call or submit a quote request, let us know your availability and any time constraints. We offer flexible scheduling to work with your busy schedule. Morning and afternoon time blocks are available."
    },
    {
      question: "What happens after I submit a quote request?",
      answer: "Here's what to expect: Within 2 hours (during business hours), we'll call or text you to discuss your needs and provide a quote. We'll answer any questions and schedule your service at a convenient time. Before your appointment, we'll send a confirmation and call when we're on our way. It's that simple!"
    },
    {
      question: "Do you serve my area?",
      answer: "We proudly serve all of Greater Houston including Houston, Katy, Sugar Land, Cypress, The Woodlands, Pearland, Spring, Tomball, Richmond, Rosenberg, Missouri City, Stafford, Friendswood, League City, and surrounding communities. If you're in the Houston metro area, we likely serve your neighborhood. Call us to confirm!"
    },
    {
      question: "What if I have questions after business hours?",
      answer: "You can still submit a quote request through our online form 24/7, and we'll respond first thing the next business day. For emergency water damage, call our main number anytime—we answer 24/7 for water emergencies. For general questions that can wait, you can also email us at dirtfreecarpet@ymail.com and we'll reply within one business day."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet",
            "image": "https://dirtfreecarpet.com/logo.png",
            "@id": "https://dirtfreecarpet.com",
            "url": "https://dirtfreecarpet.com",
            "telephone": "+17137302782",
            "email": "dirtfreecarpet@ymail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "1308 Upland Drive",
              "addressLocality": "Katy",
              "addressRegion": "TX",
              "postalCode": "77449",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 29.7858,
              "longitude": -95.8244
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "08:00",
                "closes": "18:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Sunday",
                "opens": "10:00",
                "closes": "16:00"
              }
            ],
            "sameAs": [
              "https://www.facebook.com/dirtfreecarpet",
              "https://nextdoor.com/pages/dirt-free-carpet-katy-tx"
            ],
            "priceRange": "$$",
            "areaServed": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": 29.7604,
                "longitude": -95.3698
              },
              "geoRadius": "50000"
            },
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+17137302782",
                "contactType": "customer service",
                "areaServed": "US",
                "availableLanguage": ["en", "es"],
                "contactOption": "TollFree"
              },
              {
                "@type": "ContactPoint",
                "telephone": "+17137302782",
                "contactType": "emergency",
                "areaServed": "US",
                "availableLanguage": ["en", "es"],
                "hoursAvailable": "24/7"
              }
            ]
          })
        }}
      />

      {/* ============================================
          SECTION 1: HERO SECTION
          ============================================ */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 md:py-24">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Phone className="w-4 h-4" />
              <span>Available Mon-Fri 8AM-6PM, Sun 10AM-4PM</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Let&apos;s Get Your Carpets
              <span className="block text-yellow-300">Dirt Free!</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Call, text, or submit a quote request. We respond fast and make scheduling easy.
            </p>

            {/* Primary Contact Methods */}
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {/* Phone */}
              <a
                href="tel:7137302782"
                className="bg-white text-blue-900 hover:bg-blue-50 transition-all group p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 duration-300"
              >
                <Phone className="w-8 h-8 mb-3 mx-auto text-blue-600 group-hover:scale-110 transition-transform" />
                <div className="font-bold text-lg mb-1">Call Now</div>
                <div className="text-2xl font-bold mb-2">(713) 730-2782</div>
                <div className="text-sm text-gray-600">Speak with us directly</div>
              </a>

              {/* Text */}
              <a
                href="sms:7137302782"
                className="bg-white text-blue-900 hover:bg-blue-50 transition-all group p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 duration-300"
              >
                <MessageSquare className="w-8 h-8 mb-3 mx-auto text-blue-600 group-hover:scale-110 transition-transform" />
                <div className="font-bold text-lg mb-1">Text Us</div>
                <div className="text-2xl font-bold mb-2">(713) 730-2782</div>
                <div className="text-sm text-gray-600">Prefer texting? We do too!</div>
              </a>

              {/* Email */}
              <a
                href="mailto:dirtfreecarpet@ymail.com"
                className="bg-white text-blue-900 hover:bg-blue-50 transition-all group p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 duration-300"
              >
                <Mail className="w-8 h-8 mb-3 mx-auto text-blue-600 group-hover:scale-110 transition-transform" />
                <div className="font-bold text-lg mb-1">Email Us</div>
                <div className="text-lg font-bold mb-2">dirtfreecarpet@ymail.com</div>
                <div className="text-sm text-gray-600">For detailed inquiries</div>
              </a>
            </div>

            {/* Trust Signals */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>35+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Family Owned & Operated</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Free Estimates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-yellow-300" />
                <span>Same/Next Day Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Message */}
      {submitSuccess && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-green-900 text-lg mb-2">
                  Quote Request Submitted Successfully!
                </h3>
                <p className="text-green-800 mb-3">
                  Thank you for your interest! We&apos;ll review your request and get back to you within 2 hours during business hours (Mon-Fri 8AM-6PM, Sun 10AM-4PM).
                </p>
                <p className="text-green-800 font-medium">
                  Need immediate assistance? Call us at <a href="tel:7137302782" className="underline font-bold">(713) 730-2782</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {submitError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-red-900 text-lg mb-2">
                  Unable to Submit Request
                </h3>
                <p className="text-red-800">
                  {submitError}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================
          SECTION 2: CONTACT PREFERENCES
          ============================================ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Preferred Contact Method
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We make it easy to reach us. Pick the method that works best for you.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Phone Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-blue-100">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Phone className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg text-center mb-2">Call Us</h3>
              <p className="text-sm text-gray-600 text-center mb-4">
                Speak with us directly for immediate answers
              </p>
              <a
                href="tel:7137302782"
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                (713) 730-2782
              </a>
              <p className="text-xs text-gray-500 text-center mt-3">
                Best for: Quick questions, urgent needs
              </p>
            </div>

            {/* Online Form Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-green-100">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="font-bold text-lg text-center mb-2">Online Form</h3>
              <p className="text-sm text-gray-600 text-center mb-4">
                Submit detailed quote request at your convenience
              </p>
              <a
                href="#quote-form"
                className="block w-full text-center bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Request Quote
              </a>
              <p className="text-xs text-gray-500 text-center mt-3">
                Best for: Detailed projects, after hours
              </p>
            </div>

            {/* Text Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-purple-100">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <MessageSquare className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg text-center mb-2">Text Us</h3>
              <p className="text-sm text-gray-600 text-center mb-4">
                Send photos, get quick responses on your schedule
              </p>
              <a
                href="sms:7137302782"
                className="block w-full text-center bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                (713) 730-2782
              </a>
              <p className="text-xs text-gray-500 text-center mt-3">
                Best for: Sharing photos, quick updates
              </p>
            </div>

            {/* Email Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-orange-100">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <Mail className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg text-center mb-2">Email</h3>
              <p className="text-sm text-gray-600 text-center mb-4">
                Send detailed questions or service requests
              </p>
              <a
                href="mailto:dirtfreecarpet@ymail.com"
                className="block w-full text-center bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors text-sm"
              >
                Send Email
              </a>
              <p className="text-xs text-gray-500 text-center mt-3">
                Best for: Non-urgent, detailed inquiries
              </p>
            </div>
          </div>

          {/* Emergency Contact Callout */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl p-8 shadow-xl">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <AlertCircle className="w-8 h-8" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">24/7 Emergency Water Damage Service</h3>
                <p className="text-red-100 mb-4 text-lg">
                  Water damage requires immediate action. We answer calls 24 hours a day, 7 days a week for water emergencies.
                </p>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 bg-white text-red-600 px-6 py-3 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Call (713) 730-2782 Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 3: QUOTE REQUEST FORM
          ============================================ */}
      <section id="quote-form" className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Request Your Free Quote
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Fill out the form below and we&apos;ll get back to you within 2 hours during business hours.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-green-600 font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              <span>No obligation • 100% free estimate</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8 shadow-lg">
            {/* Contact Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Contact Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      formErrors.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="John Smith"
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      formErrors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="(713) 555-0123"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                  )}
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      formErrors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="john@example.com"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Service Location */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Service Location
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div>
                  <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                      formErrors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="123 Main Street"
                  />
                  {formErrors.address && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.address}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* City */}
                  <div>
                    <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                      City <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        formErrors.city ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Katy"
                    />
                    {formErrors.city && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.city}</p>
                    )}
                  </div>

                  {/* ZIP */}
                  <div>
                    <label htmlFor="zip" className="block text-sm font-semibold text-gray-700 mb-2">
                      ZIP Code <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="zip"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                        formErrors.zip ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="77449"
                    />
                    {formErrors.zip && (
                      <p className="mt-1 text-sm text-red-600">{formErrors.zip}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600" />
                Service Details
              </h3>

              {/* Service Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  What services do you need? <span className="text-red-600">*</span>
                </label>
                <div className="grid md:grid-cols-2 gap-3">
                  {serviceOptions.map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <label
                        key={service.id}
                        className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 hover:bg-blue-50 ${
                          formData.services.includes(service.id)
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service.id)}
                          onChange={() => handleServiceChange(service.id)}
                          className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                        />
                        <IconComponent className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-gray-900">{service.label}</span>
                      </label>
                    );
                  })}
                </div>
                {formErrors.services && (
                  <p className="mt-2 text-sm text-red-600">{formErrors.services}</p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Room Count */}
                <div>
                  <label htmlFor="roomCount" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Rooms
                  </label>
                  <input
                    type="number"
                    id="roomCount"
                    value={formData.roomCount}
                    onChange={(e) => setFormData({ ...formData, roomCount: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="3"
                    min="0"
                  />
                </div>

                {/* Square Footage */}
                <div>
                  <label htmlFor="squareFootage" className="block text-sm font-semibold text-gray-700 mb-2">
                    Approximate Square Footage
                  </label>
                  <input
                    type="number"
                    id="squareFootage"
                    value={formData.squareFootage}
                    onChange={(e) => setFormData({ ...formData, squareFootage: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="1200"
                    min="0"
                  />
                </div>
              </div>

              {/* Specific Concerns */}
              <div className="mt-6">
                <label htmlFor="concerns" className="block text-sm font-semibold text-gray-700 mb-2">
                  Specific Concerns or Stains
                </label>
                <textarea
                  id="concerns"
                  value={formData.concerns}
                  onChange={(e) => setFormData({ ...formData, concerns: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Please describe any stains, odors, or specific areas of concern..."
                />
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-blue-600" />
                Additional Information
              </h3>

              <div className="space-y-6">
                {/* Preferred Date */}
                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Service Date
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                {/* How did you hear about us */}
                <div>
                  <label htmlFor="heardFrom" className="block text-sm font-semibold text-gray-700 mb-2">
                    How did you hear about us?
                  </label>
                  <select
                    id="heardFrom"
                    value={formData.heardFrom}
                    onChange={(e) => setFormData({ ...formData, heardFrom: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="">Please select...</option>
                    <option value="google">Google Search</option>
                    <option value="nextdoor">Nextdoor</option>
                    <option value="facebook">Facebook</option>
                    <option value="yelp">Yelp</option>
                    <option value="friend">Friend/Family Referral</option>
                    <option value="repeat">Previous Customer</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Additional Info */}
                <div>
                  <label htmlFor="additionalInfo" className="block text-sm font-semibold text-gray-700 mb-2">
                    Anything else we should know?
                  </label>
                  <textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Any special instructions, questions, or preferences..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Request Free Quote</span>
                  </>
                )}
              </button>

              <p className="text-sm text-gray-600 text-center">
                By submitting this form, you agree to be contacted by Dirt Free Carpet regarding your quote request.
              </p>

              <div className="flex items-center gap-2 text-green-600 font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>We&apos;ll respond within 2 hours during business hours</span>
              </div>
            </div>
          </form>

          {/* Alternative Contact */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Prefer to speak with someone directly?
            </p>
            <a
              href="tel:7137302782"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-lg"
            >
              <Phone className="w-5 h-5" />
              Call (713) 730-2782 Now
            </a>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 4: BUSINESS HOURS & AVAILABILITY
          ============================================ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Regular Business Hours */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Business Hours</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-700">Monday - Friday</span>
                  <span className="text-gray-900 font-bold">8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-700">Saturday</span>
                  <span className="text-gray-900 font-bold">Closed</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-semibold text-gray-700">Sunday</span>
                  <span className="text-gray-900 font-bold">10:00 AM - 4:00 PM</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Current Status:</strong> {(() => {
                    const now = new Date();
                    const day = now.getDay(); // 0 = Sunday, 6 = Saturday
                    const hour = now.getHours();

                    // Saturday
                    if (day === 6) return <span className="text-red-600 font-semibold">Closed (Saturday)</span>;

                    // Sunday
                    if (day === 0) {
                      if (hour >= 10 && hour < 16) {
                        return <span className="text-green-600 font-semibold">Open Now</span>;
                      }
                      return <span className="text-red-600 font-semibold">Closed</span>;
                    }

                    // Weekdays
                    if (hour >= 8 && hour < 18) {
                      return <span className="text-green-600 font-semibold">Open Now</span>;
                    }
                    return <span className="text-red-600 font-semibold">Closed</span>;
                  })()}
                </p>
                <p className="text-sm text-gray-600">
                  You can submit a quote request anytime using our online form. We&apos;ll respond during business hours!
                </p>
              </div>
            </div>

            {/* Emergency Services */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 text-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold">Emergency Services</h2>
              </div>

              <div className="mb-6">
                <div className="text-4xl font-bold mb-2">24/7 Availability</div>
                <p className="text-red-100 text-lg">
                  For water damage restoration emergencies
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Immediate Response</div>
                    <p className="text-red-100 text-sm">
                      We answer emergency calls day and night, including weekends and holidays
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Fast Arrival Time</div>
                    <p className="text-red-100 text-sm">
                      Our emergency crews are ready to respond quickly throughout Greater Houston
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-yellow-300 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-bold mb-1">Why 24/7 Matters</div>
                    <p className="text-red-100 text-sm">
                      Water damage gets worse by the hour. Mold can start growing within 24-48 hours. Every minute counts.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="tel:7137302782"
                className="block w-full text-center bg-white text-red-600 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors shadow-lg"
              >
                <Phone className="inline-block w-5 h-5 mr-2 mb-1" />
                Emergency Call: (713) 730-2782
              </a>

              <p className="text-center text-sm text-red-100 mt-4">
                For all other services, please call during regular business hours
              </p>
            </div>
          </div>

          {/* Service Commitment */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <Calendar className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600 text-sm">
                We work with your schedule to find convenient appointment times
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <Clock className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">Same/Next Day Service</h3>
              <p className="text-gray-600 text-sm">
                Often available for urgent (non-emergency) cleaning needs
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md text-center">
              <Phone className="w-10 h-10 text-blue-600 mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">We Call Before We Come</h3>
              <p className="text-gray-600 text-sm">
                You&apos;ll get a courtesy call when our crew is on the way
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 5: SERVICE AREA MAP
          ============================================ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We Serve All of Greater Houston
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional carpet and upholstery cleaning throughout the Houston metro area
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d443013.2999634039!2d-95.76588788047373!3d29.817178577267206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Greater Houston Service Area Map"
              ></iframe>
            </div>

            {/* Service Areas List */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Cities We Serve</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  'Houston',
                  'Katy',
                  'Sugar Land',
                  'Cypress',
                  'The Woodlands',
                  'Pearland',
                  'Spring',
                  'Tomball',
                  'Richmond',
                  'Rosenberg',
                  'Missouri City',
                  'Stafford',
                  'Friendswood',
                  'League City',
                  'Humble',
                  'Kingwood'
                ].map((city) => (
                  <div key={city} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="font-medium text-gray-900">{city}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  Don&apos;t See Your City?
                </h4>
                <p className="text-gray-700 mb-4">
                  We serve many more communities throughout the Greater Houston area. If you&apos;re in the Houston metro, we likely serve your neighborhood!
                </p>
                <a
                  href="tel:7137302782"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call (713) 730-2782 to Confirm
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 6: WHAT TO EXPECT
          ============================================ */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What to Expect When You Contact Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Here&apos;s our simple, straightforward process from first contact to sparkling clean carpets
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            {[
              {
                step: 1,
                title: 'You Contact Us',
                description: 'Call, text, email, or submit our online form. We respond to calls immediately during business hours and reply to forms within 2 hours.',
                icon: Phone,
                color: 'blue'
              },
              {
                step: 2,
                title: 'We Discuss Your Needs',
                description: 'Tell us about your carpets, stains, or concerns. We ask questions to understand exactly what you need and provide recommendations.',
                icon: MessageSquare,
                color: 'green'
              },
              {
                step: 3,
                title: 'Free Quote',
                description: 'We provide an accurate, upfront quote with no hidden fees. For most jobs, we can quote over the phone. Complex projects may need an in-person estimate.',
                icon: DollarSign,
                color: 'purple'
              },
              {
                step: 4,
                title: 'Schedule Service',
                description: 'We find a time that works with your schedule. Same-day and next-day appointments are often available. We confirm all details before the appointment.',
                icon: Calendar,
                color: 'orange'
              },
              {
                step: 5,
                title: 'We Arrive on Time',
                description: 'Our crew calls when they&apos;re on the way. We arrive in professional uniforms with clearly marked trucks. You&apos;ll know exactly who&apos;s at your door.',
                icon: Navigation,
                color: 'red'
              },
              {
                step: 6,
                title: 'Professional Cleaning',
                description: 'We protect your furniture, clean thoroughly, and treat problem areas. Our experienced technicians use advanced equipment and eco-friendly solutions.',
                icon: Sparkles,
                color: 'teal'
              },
              {
                step: 7,
                title: 'Walkthrough & Payment',
                description: 'We walk through with you to ensure you&apos;re 100% satisfied. You pay only after the work is complete and you&apos;re happy with the results.',
                icon: ThumbsUp,
                color: 'green'
              }
            ].map((item, index) => {
              const IconComponent = item.icon;
              const isLast = index === 6;

              return (
                <div key={item.step} className="relative">
                  <div className="flex gap-6 pb-12">
                    {/* Icon Column */}
                    <div className="relative flex flex-col items-center">
                      <div className={`w-14 h-14 rounded-full bg-${item.color}-100 flex items-center justify-center shadow-lg z-10`}>
                        <IconComponent className={`w-7 h-7 text-${item.color}-600`} />
                      </div>
                      {!isLast && (
                        <div className="absolute top-14 w-0.5 h-full bg-gray-300"></div>
                      )}
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 pt-2">
                      <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-4">
                          <span className="text-4xl font-bold text-gray-200">
                            {item.step}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              {item.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6 text-lg">
              Ready to experience our hassle-free service?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
              >
                <FileText className="w-5 h-5" />
                Request Free Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 7: CONTACT FAQ
          ============================================ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about contacting us and scheduling service
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <HelpCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="font-bold text-gray-900 text-lg">
                      {faq.question}
                    </span>
                  </div>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 pt-2">
                    <div className="pl-10">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions? */}
          <div className="mt-12 bg-blue-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Still Have Questions?
            </h3>
            <p className="text-gray-700 mb-6">
              We&apos;re here to help! Contact us and we&apos;ll answer any questions you have about our services or process.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:7137302782"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call (713) 730-2782
              </a>
              <a
                href="sms:7137302782"
                className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                Text Us
              </a>
              <a
                href="mailto:dirtfreecarpet@ymail.com"
                className="inline-flex items-center gap-2 bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                <Mail className="w-5 h-5" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 8: OFFICE LOCATION
          ============================================ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Office Info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Office & Service Center
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Located in Katy, Texas, we&apos;ve been serving the Greater Houston area for over 35 years. While most of our work happens at your location, you&apos;re always welcome to reach us at our office.
              </p>

              {/* Contact Details */}
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Address</div>
                    <p className="text-gray-700">
                      1308 Upland Drive<br />
                      Katy, TX 77449
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=1308+Upland+Drive+Katy+TX+77449"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 font-semibold text-sm mt-1 inline-flex items-center gap-1"
                    >
                      Get Directions
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Phone</div>
                    <a
                      href="tel:7137302782"
                      className="text-gray-700 hover:text-blue-600 transition-colors text-lg"
                    >
                      (713) 730-2782
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-1">Email</div>
                    <a
                      href="mailto:dirtfreecarpet@ymail.com"
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      dirtfreecarpet@ymail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 mb-2">Business Hours</div>
                    <div className="text-gray-700 space-y-1 text-sm">
                      <div>Monday - Friday: 8:00 AM - 6:00 PM</div>
                      <div>Saturday: Closed</div>
                      <div>Sunday: 10:00 AM - 4:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <p className="text-sm text-gray-700">
                  <strong className="text-gray-900">Note:</strong> Our office is primarily for administrative purposes. All cleaning services are performed at your location. We travel throughout Greater Houston to serve you.
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-xl h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3465.123456789!2d-95.82440!3d29.78580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDQ3JzA4LjkiTiA5NcKwNDknMjcuOCJX!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dirt Free Carpet Office Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 9: TRUST SIGNALS
          ============================================ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Houston Homeowners Trust Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We&apos;ve earned our reputation through decades of reliable, professional service
            </p>
          </div>

          {/* Trust Signals Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">35+</div>
              <div className="font-semibold text-gray-900 mb-1">Years in Business</div>
              <p className="text-sm text-gray-600">
                Three decades of experience serving Greater Houston
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-green-600 mb-2">4.9</div>
              <div className="font-semibold text-gray-900 mb-1">Average Rating</div>
              <p className="text-sm text-gray-600">
                Consistently excellent reviews across all platforms
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-4xl font-bold text-purple-600 mb-2">1000s</div>
              <div className="font-semibold text-gray-900 mb-1">Happy Customers</div>
              <p className="text-sm text-gray-600">
                Thousands of satisfied Houston-area homeowners
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-4xl font-bold text-orange-600 mb-2">100%</div>
              <div className="font-semibold text-gray-900 mb-1">Family Owned</div>
              <p className="text-sm text-gray-600">
                Local, family business that cares about every customer
              </p>
            </div>
          </div>

          {/* Detailed Trust Points */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <BadgeCheck className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Licensed & Insured</h3>
              <p className="text-gray-600 text-sm">
                Fully licensed, bonded, and insured for your peace of mind and protection.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <TrendingUp className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Proven Track Record</h3>
              <p className="text-gray-600 text-sm">
                35+ years of consistently excellent service throughout Greater Houston.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <Award className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Industry Certified</h3>
              <p className="text-gray-600 text-sm">
                Our technicians are trained and certified in the latest cleaning methods.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <Shield className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Satisfaction Guaranteed</h3>
              <p className="text-gray-600 text-sm">
                We&apos;re not satisfied until you&apos;re 100% happy with the results.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <Users className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Experienced Team</h3>
              <p className="text-gray-600 text-sm">
                Professional, background-checked technicians who treat your home with respect.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <Zap className="w-10 h-10 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Advanced Equipment</h3>
              <p className="text-gray-600 text-sm">
                State-of-the-art cleaning equipment and eco-friendly solutions.
              </p>
            </div>
          </div>

          {/* Nextdoor Favorite Badge */}
          <div className="mt-12 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl p-8 text-center">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4">
              <Award className="w-12 h-12" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Nextdoor Neighborhood Favorite 2022
            </h3>
            <p className="text-green-100 text-lg">
              Voted favorite by Houston neighbors on Nextdoor
            </p>
          </div>
        </div>
      </section>

      {/* ============================================
          SECTION 10: FINAL CTA
          ============================================ */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Your Carpets Dirt Free?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Contact us today for your free quote. We respond fast and make scheduling easy.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {/* Phone */}
            <a
              href="tel:7137302782"
              className="bg-white text-gray-900 rounded-2xl p-6 text-center hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7 text-blue-600" />
              </div>
              <div className="font-bold mb-2">Call Us</div>
              <div className="text-xl font-bold text-blue-600">(713) 730-2782</div>
            </a>

            {/* Text */}
            <a
              href="sms:7137302782"
              className="bg-white text-gray-900 rounded-2xl p-6 text-center hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-7 h-7 text-purple-600" />
              </div>
              <div className="font-bold mb-2">Text Us</div>
              <div className="text-xl font-bold text-purple-600">(713) 730-2782</div>
            </a>

            {/* Online Form */}
            <a
              href="#quote-form"
              className="bg-white text-gray-900 rounded-2xl p-6 text-center hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
            >
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-7 h-7 text-green-600" />
              </div>
              <div className="font-bold mb-2">Online Form</div>
              <div className="text-sm font-semibold text-green-600">Get Free Quote</div>
            </a>

            {/* Email */}
            <a
              href="mailto:dirtfreecarpet@ymail.com"
              className="bg-white text-gray-900 rounded-2xl p-6 text-center hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-orange-600" />
              </div>
              <div className="font-bold mb-2">Email Us</div>
              <div className="text-xs font-semibold text-orange-600">dirtfreecarpet@ymail.com</div>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-blue-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-yellow-300" />
              <span>Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-yellow-300" />
              <span>Same/Next Day Service</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-yellow-300" />
              <span>35+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-yellow-300" />
              <span>100% Satisfaction Guaranteed</span>
            </div>
          </div>

          {/* Emergency */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-red-600 rounded-xl px-6 py-3">
              <div className="flex items-center gap-2 text-white font-semibold">
                <AlertCircle className="w-5 h-5" />
                <span>24/7 Emergency Water Damage Service Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
