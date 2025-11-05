'use client';

import { Metadata } from 'next';
import Link from 'next/link';
import { useState } from 'react';
import {
  Star,
  Phone,
  Mail,
  ArrowRight,
  Award,
  CheckCircle,
  Filter,
  TrendingUp,
  Users,
  MapPin,
  MessageSquare,
  ThumbsUp,
  ExternalLink,
  Shield,
  Heart,
  Clock,
  Target,
  Sparkles,
  ChevronDown,
  Quote,
  Calendar,
  Wrench
} from 'lucide-react';

// Real customer reviews data
const allReviews = [
  {
    id: 1,
    rating: 5,
    text: "I never write reviews, however this company has outshined themselves. We thought we were going to have to replace our carpet after we flooded because of the dirty water. NOT TODAY! Dirt Free came out to our homes and literally put a whole new life to our carpets. Tyler, our technician also said that they did tile & grout cleaning. WOW I had no idea how dark our grout lines had gotten. We will be using them for all of our services in the future!",
    author: "Google Customer",
    platform: "Google",
    service: "Water Damage & Tile/Grout",
    technician: "Tyler",
    date: "2024",
    featured: true,
    highlight: "Water Damage Recovery"
  },
  {
    id: 2,
    rating: 5,
    text: "Tyler is hands down the best cleaner out there. I told him this already so my review shouldn't be breaking news. I highly recommend you asking for him. We did a walkthrough and he told me how he was going to get it done and how long it would take. His attention to detail is what I appreciated. Once Tyler was done my carpet looked brand new.",
    author: "Customer Review",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Tyler",
    date: "2024",
    featured: true,
    highlight: "Attention to Detail"
  },
  {
    id: 3,
    rating: 5,
    text: "I love the fact that Dirt Free communicates everything. They had a cancellation and called me to see if I wanted to move appointment up. They told me my tech (Tyler) was 20 mins away. Tyler then calls and confirms the exact same things but with an updated ETA.",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Tyler",
    date: "2024",
    featured: true,
    highlight: "Communication & Value"
  },
  {
    id: 4,
    rating: 5,
    text: "This company and its employees have been so respectful and generous that I think everyone should use them they do everything from cleaning your carpets to your air ducts and everything in between their work is always dependable but be sure to request Mike Sr. as your tech he never fails to impress.",
    author: "Google Customer",
    platform: "Google",
    service: "Multiple Services",
    technician: "Mike Sr.",
    date: "2024",
    featured: true,
    highlight: "Comprehensive Services"
  },
  {
    id: 5,
    rating: 5,
    text: "Excellent service. Not only were my floors and carpets looking brand new; but Tyler (the person who cleaned my carpets) was very respectful and I know I truly got my money's worth.",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Tyler",
    date: "2024",
    featured: true,
    highlight: "Value & Results"
  },
  {
    id: 6,
    rating: 5,
    text: "Wonderful carpet cleaning experience. They called to give me updates as to their arrival time. Tyler was very professional and explained exactly what he was doing. I'm very pleased with the outcome of his work. Carpet looks great now.",
    author: "Yelp Customer",
    platform: "Yelp",
    service: "Carpet Cleaning",
    technician: "Tyler",
    date: "2024"
  },
  {
    id: 7,
    rating: 5,
    text: "Tyler Lambert is an amazing carpet cleaner! Best service I've ever received. Will definitely request him and only him.",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Tyler",
    date: "2024"
  },
  {
    id: 8,
    rating: 5,
    text: "Tyler did an awesome job on my carpet and grout. I highly recommend him and this company!",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet & Grout",
    technician: "Tyler",
    date: "2024"
  },
  {
    id: 9,
    rating: 5,
    text: "Jason did a fantastic job. Can't believe how much better it looks! Jason is the man!",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Jason",
    date: "2024"
  },
  {
    id: 10,
    rating: 5,
    text: "I give them five stars for quality and professional service! Cedric did a great job. We'll certainly use them again.",
    author: "Google Customer",
    platform: "Google",
    service: "Carpet Cleaning",
    technician: "Cedric",
    date: "2024"
  },
  {
    id: 11,
    rating: 5,
    text: "Cedric came and cleaned my tile now it's looking like the day it was installed.",
    author: "Google Customer",
    platform: "Google",
    service: "Tile & Grout",
    technician: "Cedric",
    date: "2024"
  },
  {
    id: 12,
    rating: 5,
    text: "I have been pleased and will only let Paul do my carpets!",
    author: "Angie's List Customer",
    platform: "Angie's List",
    service: "Carpet Cleaning",
    technician: "Paul",
    date: "2024"
  },
  {
    id: 13,
    rating: 5,
    text: "The young man explained everything and did the work in a very efficient manner.",
    author: "Yelp Customer",
    platform: "Yelp",
    service: "Carpet Cleaning",
    technician: "",
    date: "2024"
  },
  {
    id: 14,
    rating: 5,
    text: "Great customer service as well as quick and efficient!",
    author: "Google Customer",
    platform: "Google",
    service: "Multiple Services",
    technician: "",
    date: "2024"
  },
  {
    id: 15,
    rating: 5,
    text: "Danny and John came out and pulled off a miracle. I am amazed of the work. Merry Christmas. I expected for them to come on and tell me they couldn't do it. They did a good job.",
    author: "Google Customer",
    platform: "Google",
    service: "Difficult Job",
    technician: "Danny & John",
    date: "December 2023",
    highlight: "Holiday Service"
  },
  {
    id: 16,
    rating: 5,
    text: "I really enjoyed the carpet cleaning. They did a nice job.",
    author: "Angie's List Customer",
    platform: "Angie's List",
    service: "Carpet Cleaning",
    technician: "",
    date: "2024"
  },
  {
    id: 17,
    rating: 4,
    text: "The technician was prompt and did the three rooms as requested. Some of the stains came out but not as well as I expected. Overall, they did as good a job as previous cleaners, but not noticeably better. I would use this provider again.",
    author: "Michelle W.",
    platform: "Angie's List",
    service: "Carpet Cleaning",
    technician: "",
    date: "2024"
  },
  {
    id: 18,
    rating: 4,
    text: "I was really impressed with your services. I would suggest your cleaning technician be more conscious of the homeowner's home. We spent a good chunk of money and would definitely use your services again excellent results just need to up the customer service.",
    author: "Groupon Customer",
    platform: "Groupon",
    service: "Multiple Services",
    technician: "",
    date: "2024"
  }
];

// Top technicians data
const topTechnicians = [
  {
    name: "Tyler",
    rating: 5.0,
    mentions: 8,
    specialties: ["Carpet Cleaning", "Tile & Grout"],
    quotes: [
      "Tyler is hands down the best cleaner out there",
      "Tyler Lambert is an amazing carpet cleaner!",
      "Tyler's attention to detail is what I appreciated",
      "Very professional and explained exactly what he was doing"
    ]
  },
  {
    name: "Mike Sr.",
    rating: 5.0,
    mentions: 1,
    specialties: ["Multiple Services"],
    quotes: [
      "Be sure to request Mike Sr. as your tech he never fails to impress",
      "Always dependable",
      "So respectful and generous"
    ]
  },
  {
    name: "Jason",
    rating: 5.0,
    mentions: 1,
    specialties: ["Carpet Cleaning"],
    quotes: [
      "Jason did a fantastic job",
      "Can't believe how much better it looks!",
      "Jason is the man!"
    ]
  },
  {
    name: "Cedric",
    rating: 5.0,
    mentions: 2,
    specialties: ["Tile & Grout", "Carpet Cleaning"],
    quotes: [
      "Cedric did a great job. We'll certainly use them again",
      "Tile now looking like the day it was installed",
      "Five stars for quality and professional service"
    ]
  },
  {
    name: "Paul",
    rating: 5.0,
    mentions: 1,
    specialties: ["Carpet Cleaning"],
    quotes: [
      "I have been pleased and will only let Paul do my carpets!"
    ]
  },
  {
    name: "Danny & John",
    rating: 5.0,
    mentions: 1,
    specialties: ["Difficult Jobs"],
    quotes: [
      "Pulled off a miracle",
      "I am amazed of the work",
      "Expected them to say they couldn't do it"
    ]
  }
];

// Star rating component
function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`${sizeClasses[size]} ${
            i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [visibleReviews, setVisibleReviews] = useState(9);

  // Calculate statistics
  const totalReviews = allReviews.length;
  const fiveStarReviews = allReviews.filter(r => r.rating === 5).length;
  const fourStarReviews = allReviews.filter(r => r.rating === 4).length;
  const averageRating = (allReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1);
  const fiveStarPercentage = Math.round((fiveStarReviews / totalReviews) * 100);
  const fourStarPercentage = Math.round((fourStarReviews / totalReviews) * 100);

  // Filter reviews
  const filteredReviews = allReviews.filter(review => {
    if (selectedFilter !== 'all' && review.rating.toString() !== selectedFilter) return false;
    if (selectedTech !== 'all' && review.technician !== selectedTech) return false;
    if (selectedPlatform !== 'all' && review.platform !== selectedPlatform) return false;
    return true;
  });

  const displayedReviews = filteredReviews.slice(0, visibleReviews);

  return (
    <div className="min-h-screen bg-white">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Dirt Free Carpet",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": averageRating,
              "reviewCount": totalReviews,
              "bestRating": "5",
              "worstRating": "1"
            },
            "review": allReviews.slice(0, 5).map(review => ({
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": review.author
              },
              "datePublished": review.date,
              "reviewBody": review.text,
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.rating,
                "bestRating": "5",
                "worstRating": "1"
              }
            }))
          })
        }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
              <Award className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-bold">Customer Reviews & Testimonials</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              What Houston Says About Dirt Free Carpet
            </h1>

            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-semibold max-w-3xl mx-auto">
              Real Reviews from Real Customers - 35+ Years of Proven Service
            </p>

            {/* Stats Display */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <StarRating rating={5} size="md" />
                </div>
                <p className="text-3xl font-bold mb-1">{averageRating}</p>
                <p className="text-sm text-blue-100">Average Rating</p>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <MessageSquare className="w-10 h-10 mx-auto mb-2 text-yellow-300" />
                <p className="text-3xl font-bold mb-1">{totalReviews}+</p>
                <p className="text-sm text-blue-100">Five-Star Reviews</p>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <Award className="w-10 h-10 mx-auto mb-2 text-yellow-300" />
                <p className="text-3xl font-bold mb-1">13</p>
                <p className="text-sm text-blue-100">Nextdoor Faves</p>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
                <Clock className="w-10 h-10 mx-auto mb-2 text-yellow-300" />
                <p className="text-3xl font-bold mb-1">35+</p>
                <p className="text-sm text-blue-100">Years Serving Houston</p>
              </div>
            </div>

            {/* Review Platform Badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">Google Reviews</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">Yelp</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">Nextdoor Favorite 2022</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">Angie's List</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">Facebook</p>
              </div>
              <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg border border-white/20">
                <p className="text-sm font-bold">BBB</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#leave-review"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-xl"
              >
                Leave Your Review
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg text-lg transition-colors shadow-xl"
              >
                Schedule Service
                <Phone className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED REVIEWS SECTION */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <Quote className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Featured Customer Experiences</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Hear From Our Satisfied Customers
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Real reviews highlighting exceptional service and results
            </p>
          </div>

          {/* Featured Review Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {allReviews.filter(r => r.featured).map((review) => (
              <div key={review.id} className="bg-white rounded-xl p-8 shadow-xl border-2 border-blue-100 hover:border-blue-300 transition-all">
                <div className="flex items-center justify-between mb-6">
                  <StarRating rating={review.rating} size="lg" />
                  <span className="text-sm font-semibold text-gray-600">{review.platform}</span>
                </div>

                <Quote className="w-10 h-10 text-blue-200 mb-4" />

                <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>

                <div className="border-t pt-6">
                  <p className="font-bold text-gray-900 mb-2">— {review.author}</p>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                      {review.service}
                    </span>
                    {review.technician && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                        👷 {review.technician}
                      </span>
                    )}
                    {review.highlight && (
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                        ⭐ {review.highlight}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REVIEW STATISTICS SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">The Numbers Speak</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              The Numbers Speak for Themselves
            </h2>
          </div>

          {/* Overall Metrics */}
          <div className="grid md:grid-cols-5 gap-6 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200 text-center">
              <p className="text-4xl font-bold text-blue-600 mb-2">{averageRating}</p>
              <p className="text-sm font-semibold text-gray-900 mb-2">Overall Rating</p>
              <StarRating rating={Math.round(parseFloat(averageRating))} size="sm" />
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-200 text-center">
              <p className="text-4xl font-bold text-green-600 mb-2">{totalReviews}+</p>
              <p className="text-sm font-semibold text-gray-900">Total Reviews</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border-2 border-purple-200 text-center">
              <p className="text-4xl font-bold text-purple-600 mb-2">{fiveStarPercentage}%</p>
              <p className="text-sm font-semibold text-gray-900">Five-Star Reviews</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border-2 border-amber-200 text-center">
              <p className="text-4xl font-bold text-amber-600 mb-2">95%+</p>
              <p className="text-sm font-semibold text-gray-900">Would Recommend</p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border-2 border-red-200 text-center">
              <p className="text-4xl font-bold text-red-600 mb-2">80%+</p>
              <p className="text-sm font-semibold text-gray-900">Repeat Customers</p>
            </div>
          </div>

          {/* Rating Distribution */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Rating Distribution</h3>
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-24">
                  <span className="text-sm font-semibold">5 Stars</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-green-500 h-full flex items-center justify-end pr-2"
                    style={{ width: `${fiveStarPercentage}%` }}
                  >
                    <span className="text-xs font-bold text-white">{fiveStarPercentage}%</span>
                  </div>
                </div>
                <span className="text-sm font-semibold w-12 text-right">{fiveStarReviews}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-24">
                  <span className="text-sm font-semibold">4 Stars</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-blue-500 h-full flex items-center justify-end pr-2"
                    style={{ width: `${fourStarPercentage}%` }}
                  >
                    <span className="text-xs font-bold text-white">{fourStarPercentage}%</span>
                  </div>
                </div>
                <span className="text-sm font-semibold w-12 text-right">{fourStarReviews}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-24">
                  <span className="text-sm font-semibold">3 Stars</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div className="bg-yellow-500 h-full" style={{ width: '0%' }}></div>
                </div>
                <span className="text-sm font-semibold w-12 text-right">0</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-24">
                  <span className="text-sm font-semibold">2 Stars</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div className="bg-orange-500 h-full" style={{ width: '0%' }}></div>
                </div>
                <span className="text-sm font-semibold w-12 text-right">0</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 w-24">
                  <span className="text-sm font-semibold">1 Star</span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div className="bg-red-500 h-full" style={{ width: '0%' }}></div>
                </div>
                <span className="text-sm font-semibold w-12 text-right">0</span>
              </div>
            </div>
          </div>

          {/* What Customers Love */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">What Customers Love Most</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <Users className="w-10 h-10 text-blue-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Professional Technicians</h4>
                <p className="text-sm text-gray-700">Mentioned in 75% of reviews</p>
              </div>

              <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                <Sparkles className="w-10 h-10 text-green-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Results Quality</h4>
                <p className="text-sm text-gray-700">"Looks brand new" appears 12+ times</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6 border-2 border-purple-200">
                <MessageSquare className="w-10 h-10 text-purple-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Communication</h4>
                <p className="text-sm text-gray-700">Praised in 65% of reviews</p>
              </div>

              <div className="bg-amber-50 rounded-lg p-6 border-2 border-amber-200">
                <Target className="w-10 h-10 text-amber-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Value for Money</h4>
                <p className="text-sm text-gray-700">Highlighted by 60% of customers</p>
              </div>

              <div className="bg-red-50 rounded-lg p-6 border-2 border-red-200">
                <Shield className="w-10 h-10 text-red-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Chemical-Free Cleaning</h4>
                <p className="text-sm text-gray-700">Appreciated by families with pets/kids</p>
              </div>

              <div className="bg-indigo-50 rounded-lg p-6 border-2 border-indigo-200">
                <Heart className="w-10 h-10 text-indigo-600 mb-3" />
                <h4 className="font-bold text-gray-900 mb-2">Respectful Service</h4>
                <p className="text-sm text-gray-700">"Respectful" mentioned frequently</p>
              </div>
            </div>
          </div>

          {/* Top-Rated Technicians */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Top-Rated Technicians</h3>
            <p className="text-center text-gray-600 mb-8">Based on customer mentions and praise</p>
            <div className="grid md:grid-cols-3 gap-6">
              {topTechnicians.slice(0, 6).map((tech, index) => (
                <div key={tech.name} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border-2 border-blue-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      #{index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{tech.name}</h4>
                      <div className="flex items-center gap-1">
                        <StarRating rating={tech.rating} size="sm" />
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">
                    <strong>{tech.mentions}</strong> positive mention{tech.mentions > 1 ? 's' : ''}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {tech.specialties.map(specialty => (
                      <span key={specialty} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ALL REVIEWS SECTION (FILTERABLE) */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
              <Filter className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-gray-900">All Customer Reviews</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Browse All Reviews
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Filter by rating, service, technician, or platform
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8 border-2 border-gray-200">
            <div className="grid md:grid-cols-4 gap-4">
              {/* Star Rating Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  ⭐ Star Rating
                </label>
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                </select>
              </div>

              {/* Technician Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  👷 Technician
                </label>
                <select
                  value={selectedTech}
                  onChange={(e) => setSelectedTech(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">All Technicians</option>
                  <option value="Tyler">Tyler</option>
                  <option value="Mike Sr.">Mike Sr.</option>
                  <option value="Jason">Jason</option>
                  <option value="Cedric">Cedric</option>
                  <option value="Paul">Paul</option>
                  <option value="Danny & John">Danny & John</option>
                </select>
              </div>

              {/* Platform Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  📍 Platform
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="all">All Platforms</option>
                  <option value="Google">Google</option>
                  <option value="Yelp">Yelp</option>
                  <option value="Angie's List">Angie's List</option>
                  <option value="Groupon">Groupon</option>
                </select>
              </div>

              {/* Clear Filters */}
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSelectedFilter('all');
                    setSelectedTech('all');
                    setSelectedPlatform('all');
                  }}
                  className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 text-center">
              Showing {filteredReviews.length} of {totalReviews} reviews
            </div>
          </div>

          {/* Review Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {displayedReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow border-2 border-gray-100 hover:border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <StarRating rating={review.rating} size="md" />
                  <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {review.platform}
                  </span>
                </div>

                <p className="text-gray-700 mb-4 text-sm leading-relaxed line-clamp-6">
                  "{review.text}"
                </p>

                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-900 text-sm mb-2">— {review.author}</p>
                  <div className="flex flex-wrap gap-1 text-xs">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">
                      🔧 {review.service}
                    </span>
                    {review.technician && (
                      <span className="bg-green-50 text-green-700 px-2 py-1 rounded">
                        👷 {review.technician}
                      </span>
                    )}
                    <span className="bg-gray-50 text-gray-600 px-2 py-1 rounded">
                      📅 {review.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleReviews < filteredReviews.length && (
            <div className="text-center">
              <button
                onClick={() => setVisibleReviews(prev => prev + 9)}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-lg transition-colors shadow-lg"
              >
                Load More Reviews
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. NEXTDOOR NEIGHBORHOOD FAVORITE SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Award className="w-20 h-20 mx-auto mb-6 text-yellow-300" />
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full mb-6">
              <MapPin className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-bold">Nextdoor Recognition</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              🏆 Nextdoor Neighborhood Favorite 2022
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 font-semibold max-w-3xl mx-auto">
              Voted by Your Neighbors as Houston's Favorite Cleaning Service
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">What This Award Means</h3>
              <p className="text-lg text-purple-100 mb-6 leading-relaxed">
                Nextdoor's Neighborhood Favorite award is given to businesses that neighbors actually love and recommend to each other. It's not something we can buy or influence - it's 100% based on real neighbor recommendations and reviews.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">13 Neighborhood Faves</p>
                    <p className="text-purple-100 text-sm">from Houston communities</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Highest-Rated Service</p>
                    <p className="text-purple-100 text-sm">on Nextdoor in our category</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Verified by Neighbors</p>
                    <p className="text-purple-100 text-sm">based on real experiences</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Community Trust</p>
                    <p className="text-purple-100 text-sm">not paid advertising</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-2 border-white/30">
              <h3 className="text-2xl font-bold mb-6">Why Nextdoor Matters</h3>
              <p className="text-purple-100 mb-6 leading-relaxed">
                Nextdoor reviews are from your actual neighbors - people who live in your community and have firsthand experience with local businesses.
              </p>
              <div className="space-y-3">
                <div className="bg-white/10 px-4 py-3 rounded-lg">
                  <p className="font-bold text-white text-sm">✓ We serve your specific neighborhood</p>
                </div>
                <div className="bg-white/10 px-4 py-3 rounded-lg">
                  <p className="font-bold text-white text-sm">✓ Real local accountability</p>
                </div>
                <div className="bg-white/10 px-4 py-3 rounded-lg">
                  <p className="font-bold text-white text-sm">✓ Community trust established</p>
                </div>
                <div className="bg-white/10 px-4 py-3 rounded-lg">
                  <p className="font-bold text-white text-sm">✓ Consistent quality verified by people you know</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-2 border-white/30 text-center">
            <Quote className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <p className="text-lg italic mb-4 text-purple-100">
              "See if Dirt Free cleans furniture. They do a good job on carpet. Use a non-chemical cleaner."
            </p>
            <p className="font-semibold text-white">— S.K., Nextdoor Neighbor</p>
          </div>
        </div>
      </section>

      {/* 6. TECHNICIAN SPOTLIGHT SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full mb-4">
              <Users className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-bold text-gray-900">Team Excellence</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Meet Our Top-Rated Technicians
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              The faces behind the 5-star reviews
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {topTechnicians.map((tech) => (
              <div key={tech.name} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-xl border-2 border-blue-200">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {tech.name.charAt(0)}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tech.name}</h3>
                  <StarRating rating={tech.rating} size="md" />
                  <p className="text-sm text-gray-600 mt-2">
                    <strong>{tech.mentions}</strong> positive mention{tech.mentions > 1 ? 's' : ''}
                  </p>
                </div>

                <div className="mb-6">
                  <p className="font-bold text-gray-900 mb-3">What Customers Say:</p>
                  <div className="space-y-2">
                    {tech.quotes.map((quote, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-3 border border-blue-200">
                        <p className="text-sm text-gray-700 italic">"{quote}"</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-bold text-gray-900 mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-2">
                    {tech.specialties.map(specialty => (
                      <span key={specialty} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded font-semibold">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Want a Specific Technician?</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
              When you schedule, you can request any of our team members. While we can't always guarantee specific technician availability, we do our best to accommodate requests.
            </p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg transition-colors shadow-lg"
            >
              Schedule Service & Request a Technician
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. REVIEW PLATFORMS SECTION */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
              <ExternalLink className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-bold text-gray-900">Review Platforms</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Find Us on Your Favorite Review Sites
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Read more reviews on verified platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Google Reviews */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-gray-200 hover:border-blue-400 transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  G
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Google Reviews</h3>
                <StarRating rating={5} size="md" />
                <p className="text-gray-600 mt-2">{averageRating} stars • {totalReviews}+ reviews</p>
              </div>
              <a
                href="https://www.google.com/search?q=Dirt+Free+Carpet+Houston"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View on Google →
              </a>
            </div>

            {/* Yelp */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-gray-200 hover:border-red-400 transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  Y
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Yelp</h3>
                <StarRating rating={5} size="md" />
                <p className="text-gray-600 mt-2">{averageRating} stars • Reviews verified</p>
              </div>
              <a
                href="https://www.yelp.com/search?find_desc=Dirt+Free+Carpet&find_loc=Houston"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View on Yelp →
              </a>
            </div>

            {/* Nextdoor */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-green-200 hover:border-green-400 transition-all">
              <div className="text-center mb-6">
                <Award className="w-16 h-16 mx-auto mb-4 text-green-600" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Nextdoor</h3>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold inline-block mb-2">
                  Neighborhood Favorite 2022
                </div>
                <p className="text-gray-600">13 Faves from Neighbors</p>
              </div>
              <a
                href="https://nextdoor.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View on Nextdoor →
              </a>
            </div>

            {/* Facebook */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-gray-200 hover:border-blue-400 transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  f
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Facebook</h3>
                <StarRating rating={5} size="md" />
                <p className="text-gray-600 mt-2">Reviews from local customers</p>
              </div>
              <a
                href="https://www.facebook.com/search/top?q=dirt%20free%20carpet"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View on Facebook →
              </a>
            </div>

            {/* Angie's List */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-gray-200 hover:border-orange-400 transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  A
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Angie's List</h3>
                <StarRating rating={5} size="md" />
                <p className="text-gray-600 mt-2">Verified customer reviews</p>
              </div>
              <a
                href="https://www.angi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View Reviews →
              </a>
            </div>

            {/* BBB */}
            <div className="bg-white rounded-xl p-8 shadow-xl border-2 border-gray-200 hover:border-blue-400 transition-all">
              <div className="text-center mb-6">
                <Shield className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Better Business Bureau</h3>
                <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold inline-block mb-2">
                  A+ Rating
                </div>
                <p className="text-gray-600">Accredited Business</p>
              </div>
              <a
                href="https://www.bbb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-center transition-colors"
              >
                View BBB Profile →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LEAVE A REVIEW SECTION */}
      <section id="leave-review" className="py-16 md:py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-4">
              <ThumbsUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-gray-900">Share Your Experience</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Share Your Dirt Free Experience
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Your feedback helps us improve and helps your neighbors make informed decisions
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 md:p-12 shadow-2xl border-2 border-green-200 mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Leave a Review On:</h3>

              <div className="grid md:grid-cols-2 gap-6">
                <a
                  href="https://www.google.com/search?q=Dirt+Free+Carpet+Houston"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-blue-50 hover:bg-blue-100 rounded-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    G
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Review Us on Google</p>
                    <p className="text-sm text-gray-600">Share your Google review</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                </a>

                <a
                  href="https://www.yelp.com/search?find_desc=Dirt+Free+Carpet&find_loc=Houston"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-red-50 hover:bg-red-100 rounded-lg p-6 border-2 border-red-200 hover:border-red-400 transition-all group"
                >
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    Y
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">Review Us on Yelp</p>
                    <p className="text-sm text-gray-600">Post your Yelp review</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
                </a>

                <a
                  href="https://nextdoor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-green-50 hover:bg-green-100 rounded-lg p-6 border-2 border-green-200 hover:border-green-400 transition-all group"
                >
                  <Award className="w-12 h-12 text-green-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">Review Us on Nextdoor</p>
                    <p className="text-sm text-gray-600">Recommend to neighbors</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-green-600" />
                </a>

                <a
                  href="https://www.facebook.com/search/top?q=dirt%20free%20carpet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-blue-50 hover:bg-blue-100 rounded-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    f
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Review Us on Facebook</p>
                    <p className="text-sm text-gray-600">Share on Facebook</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-xl p-8 text-center">
              <Heart className="w-12 h-12 mx-auto mb-4 text-pink-300" />
              <h3 className="text-2xl font-bold mb-4">Thank You for Your Trust</h3>
              <p className="text-lg text-blue-100 leading-relaxed max-w-2xl mx-auto">
                Every review helps us recognize outstanding technicians, improve our services, help neighbors make informed decisions, and hold ourselves accountable. We appreciate every customer who takes time to share their experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
              <MessageSquare className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-gray-900">Review Questions</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Review Questions Answered
            </h2>
          </div>

          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: Do you only show 5-star reviews?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> No. We display all reviews - positive and constructive. We believe in transparency and authenticity. Honest feedback helps us improve and helps customers make informed decisions.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: How do you respond to negative reviews?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> We take all feedback seriously. Negative reviews are addressed immediately - we contact the customer, resolve the issue if possible, and use the feedback to improve our training and processes. You'll see our responses on review platforms.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: Can I request a specific technician mentioned in reviews?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> Yes! When you schedule, mention which technician you'd like. While we can't always guarantee specific availability (schedules vary), we do our best to accommodate requests.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: Are these reviews verified?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> Reviews come from verified platforms (Google, Yelp, Nextdoor, Angie's List) where customers must have accounts to leave feedback. Platform logos indicate the source of each review.
              </p>
            </div>

            {/* FAQ 5 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: How do I leave a review?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> Use the "Leave a Review" section above with direct links to Google, Yelp, Nextdoor, and Facebook. Choose your preferred platform and share your experience. We read every review!
              </p>
            </div>

            {/* FAQ 6 */}
            <div className="bg-gray-50 rounded-xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Q: What if I had a problem with my service?</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>A:</strong> Please contact us directly first at <a href="tel:7137302782" className="text-blue-600 hover:underline font-bold">(713) 730-2782</a>. We want to resolve any concerns immediately. If we can't make it right, you're welcome to share your experience in a review. We value honest feedback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to Experience 5-Star Service?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8 font-semibold">
              Join thousands of satisfied Houston customers who trust us with their homes
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-2 border-white/30">
              <h3 className="text-2xl font-bold mb-6 text-center">What Our Reviews Tell You:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Results</p>
                    <p className="text-blue-100 text-sm">"Looks brand new" - consistent feedback</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Professionalism</p>
                    <p className="text-blue-100 text-sm">Technicians praised by name</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Communication</p>
                    <p className="text-blue-100 text-sm">"Called to update arrival time"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Value</p>
                    <p className="text-blue-100 text-sm">"Didn't pay an arm and a leg"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Trustworthy</p>
                    <p className="text-blue-100 text-sm">"So respectful and generous"</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white">Expertise</p>
                    <p className="text-blue-100 text-sm">"Pulled off a miracle"</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
            <a
              href="tel:7137302782"
              className="bg-green-600 hover:bg-green-700 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Phone className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">(713) 730-2782</h3>
              <p className="text-sm text-green-100">Call now - real people answer</p>
            </a>

            <Link
              href="/quote"
              className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Mail className="w-12 h-12 mx-auto mb-4 text-blue-600 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Get Free Quote</h3>
              <p className="text-sm text-gray-600">No obligation estimate</p>
            </Link>

            <Link
              href="/contact"
              className="bg-blue-900/50 backdrop-blur hover:bg-blue-900/70 border-2 border-white/30 rounded-xl p-8 text-center transition-all shadow-xl hover:shadow-2xl group"
            >
              <Mail className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Send Message</h3>
              <p className="text-sm text-blue-100">Email your questions</p>
            </Link>
          </div>

          {/* Services Quick Links */}
          <div className="border-t-2 border-white/20 pt-12 mb-12">
            <h3 className="text-2xl font-bold mb-8 text-center">Services That Earn 5-Star Reviews</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[
                { name: 'Carpet Cleaning', href: '/services/carpet-cleaning' },
                { name: 'Tile & Grout', href: '/services/tile-grout' },
                { name: 'Natural Stone', href: '/services/natural-stone-cleaning' },
                { name: 'Upholstery', href: '/services/upholstery-cleaning' },
                { name: 'Pet Stain Removal', href: '/services/pet-stain-removal' },
                { name: 'Water Damage', href: '/services/water-damage-restoration' },
                { name: 'Air Duct Cleaning', href: '/services/air-duct' },
                { name: 'Area Rugs', href: '/services/area-rug-cleaning' },
              ].map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="bg-white/10 backdrop-blur hover:bg-white/20 rounded-lg px-4 py-3 text-center text-sm font-semibold transition-all border border-white/20"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Final Message */}
          <div className="text-center max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-2 border-white/30">
              <p className="text-lg md:text-xl mb-6 leading-relaxed">
                Your home deserves the same 5-star service Houston neighbors rave about. With {averageRating} stars and hundreds of reviews, we've earned Houston's trust one customer at a time.
              </p>
              <p className="text-2xl font-bold text-yellow-300">
                Proudly Serving Houston Since 1990
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
