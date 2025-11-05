// src/app/booking-confirmation/page.tsx
import { Suspense } from 'react';
import { CheckCircle, Phone, Mail, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

// ============================================================================
// Metadata
// ============================================================================

export const metadata = {
  title: 'Booking Confirmed - Dirt Free Carpet',
  description: 'Your carpet cleaning service has been successfully booked!',
  robots: 'noindex, nofollow',
};

// ============================================================================
// Client Component for Search Params
// ============================================================================

function BookingConfirmationContent({
  searchParams,
}: {
  searchParams: { id?: string; price?: string };
}) {
  const confirmationNumber = searchParams.id || 'N/A';
  const estimatedPrice = searchParams.price || '0';

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-xl text-gray-600">
            We've received your service request and will contact you shortly
          </p>
        </div>

        {/* Confirmation Details Card */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-8">
          <div className="border-b pb-6 mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Confirmation Details
            </h2>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>
                Booked on {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Confirmation Number</h3>
                <p className="text-2xl font-mono font-bold text-blue-600">
                  {confirmationNumber}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Keep this number for your records
                </p>
              </div>
            </div>

            {estimatedPrice !== '0' && (
              <div className="flex items-start gap-4">
                <div className="bg-green-50 p-3 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Estimated Price</h3>
                  <p className="text-2xl font-bold text-gray-900">
                    ${estimatedPrice}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Final price may vary based on actual service conditions
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* What Happens Next */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-3 text-lg">
              What Happens Next?
            </h3>
            <ol className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </span>
                <span>
                  We'll call you within 2 hours to confirm your appointment time and answer any questions
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </span>
                <span>
                  You'll receive an email confirmation with all booking details
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </span>
                <span>
                  We'll send you a reminder 24 hours before your scheduled service
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </span>
                <span>
                  Our professional technician will arrive at your scheduled time
                </span>
              </li>
            </ol>
          </div>
        </div>

        {/* Contact Options */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Need to Make Changes?
          </h2>
          <p className="text-gray-600 mb-6">
            If you need to reschedule or have any questions, please contact us:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="tel:7137302782"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              <div className="bg-blue-100 p-3 rounded-full">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Call Us</div>
                <div className="text-blue-600">(713) 730-2782</div>
              </div>
            </a>
            <a
              href="mailto:info@dirtfreecarpet.com"
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
            >
              <div className="bg-blue-100 p-3 rounded-full">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Email Us</div>
                <div className="text-blue-600">info@dirtfreecarpet.com</div>
              </div>
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Back to Home
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              View Our Services
            </Button>
          </Link>
          <a href="tel:7137302782">
            <Button size="lg" className="w-full sm:w-auto">
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </Button>
          </a>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">
            Thank you for choosing Dirt Free Carpet! We've been serving Houston since 1989
            and look forward to providing you with exceptional service.
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Page Component with Suspense
// ============================================================================

export default function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: { id?: string; price?: string };
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Loading confirmation...</p>
          </div>
        </div>
      }
    >
      <BookingConfirmationContent searchParams={searchParams} />
    </Suspense>
  );
}
