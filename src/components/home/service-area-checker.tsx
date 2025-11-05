'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

// Houston area ZIP codes - comprehensive list of serviced areas
const SERVICE_AREAS = {
  'Houston': ['77001', '77002', '77003', '77004', '77005', '77006', '77007', '77008', '77009', '77010',
              '77011', '77012', '77013', '77014', '77015', '77016', '77017', '77018', '77019', '77020',
              '77021', '77022', '77023', '77024', '77025', '77026', '77027', '77028', '77029', '77030',
              '77031', '77033', '77034', '77035', '77036', '77037', '77038', '77039', '77040', '77041',
              '77042', '77043', '77044', '77045', '77046', '77047', '77048', '77049', '77050', '77051',
              '77053', '77054', '77055', '77056', '77057', '77058', '77059', '77060', '77061', '77062',
              '77063', '77064', '77065', '77066', '77067', '77068', '77069', '77070', '77071', '77072',
              '77073', '77074', '77075', '77076', '77077', '77078', '77079', '77080', '77081', '77082',
              '77083', '77084', '77085', '77086', '77087', '77088', '77089', '77090', '77091', '77092',
              '77093', '77094', '77095', '77096', '77098', '77099'],
  'Katy': ['77449', '77450', '77491', '77492', '77493', '77494'],
  'Sugar Land': ['77478', '77479', '77487', '77496', '77498'],
  'Pearland': ['77581', '77584', '77588'],
  'The Woodlands': ['77380', '77381', '77382', '77384', '77385', '77389'],
  'Cypress': ['77429', '77433'],
  'Kingwood': ['77339', '77345', '77346'],
  'Richmond': ['77406', '77407', '77469'],
  'Missouri City': ['77459', '77489'],
  'Friendswood': ['77546'],
  'League City': ['77573', '77574'],
  'Pasadena': ['77501', '77502', '77503', '77504', '77505', '77506', '77507', '77508'],
  'Spring': ['77373', '77379', '77386', '77388', '77391'],
};

type CheckResult = {
  status: 'idle' | 'checking' | 'served' | 'not-served';
  city?: string;
  message?: string;
};

export function ServiceAreaChecker() {
  const [zipCode, setZipCode] = useState('');
  const [result, setResult] = useState<CheckResult>({ status: 'idle' });
  const [error, setError] = useState('');

  const handleCheck = () => {
    // Reset states
    setError('');

    // Validate ZIP code format
    if (!zipCode || zipCode.length !== 5 || !/^\d{5}$/.test(zipCode)) {
      setError('Please enter a valid 5-digit ZIP code');
      return;
    }

    // Simulate checking (you can add loading state here)
    setResult({ status: 'checking' });

    setTimeout(() => {
      // Check if ZIP code is in our service areas
      let foundCity = '';
      let isServed = false;

      for (const [city, zips] of Object.entries(SERVICE_AREAS)) {
        if (zips.includes(zipCode)) {
          foundCity = city;
          isServed = true;
          break;
        }
      }

      if (isServed) {
        setResult({
          status: 'served',
          city: foundCity,
          message: `Great news! We serve ${foundCity}.`
        });
      } else {
        setResult({
          status: 'not-served',
          message: `We don't currently service this area, but we're expanding! Contact us to see if we can help.`
        });
      }
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  return (
    <section id="zip-checker" className="relative py-12 md:py-16 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative text-center mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Serving Greater Houston & Surrounding Areas
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed">
            From Katy to Kingwood, Pearland to Cypress - we&apos;ve got you covered
          </p>
        </div>

        {/* ZIP Code Checker */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10">
            <label htmlFor="zip-input" className="block text-lg sm:text-xl font-bold text-gray-900 mb-5 text-center">
              Check Your Service Area
            </label>

            {/* Unified Input Group - Mobile Optimized */}
            <div className="relative flex flex-col sm:flex-row items-stretch gap-3 sm:gap-0">
              <input
                id="zip-input"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter ZIP code (e.g., 77008)"
                value={zipCode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setZipCode(value);
                  setError('');
                  if (result.status !== 'idle') {
                    setResult({ status: 'idle' });
                  }
                }}
                onKeyPress={handleKeyPress}
                maxLength={5}
                className="w-full px-5 py-4 sm:py-5 text-lg sm:text-xl font-semibold border-2 border-gray-200 rounded-lg sm:rounded-l-lg sm:rounded-r-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-400 text-gray-900 transition-all"
              />
              <Button
                onClick={handleCheck}
                disabled={result.status === 'checking' || zipCode.length !== 5}
                className="px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-lg sm:rounded-l-none sm:rounded-r-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg w-full sm:w-auto"
              >
                {result.status === 'checking' ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Checking
                  </span>
                ) : (
                  'Check'
                )}
              </Button>
            </div>

            {/* Error message directly below input */}
            {error && (
              <p className="mt-3 text-base sm:text-lg text-red-600 font-bold">{error}</p>
            )}

            {/* Results */}
            {result.status === 'served' && (
              <div className="mt-6 p-6 sm:p-8 bg-green-50 border-2 border-green-300 rounded-xl backdrop-blur-sm shadow-md">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      Great news! We serve {result.city}.
                    </h3>
                    <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
                      Professional carpet cleaning with same-day or next-day availability.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button asChild className="bg-green-600 hover:bg-green-700 text-white font-bold text-base py-3 px-6 rounded-lg shadow-md hover:shadow-lg">
                        <Link href="/contact">Get Free Quote</Link>
                      </Button>
                      <Button asChild className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-bold text-base py-3 px-6 rounded-lg">
                        <a href="tel:7137302782" className="flex items-center justify-center">
                          <Phone className="w-5 h-5 mr-2" />
                          Call Now
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {result.status === 'not-served' && (
              <div className="mt-6 p-6 sm:p-8 bg-amber-50 border-2 border-amber-300 rounded-xl backdrop-blur-sm shadow-md">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-amber-100 rounded-full flex items-center justify-center">
                    <XCircle className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      Not in our current service area
                    </h3>
                    <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
                      We&apos;re expanding! Contact us to see if we can accommodate your location.
                    </p>
                    <Button asChild className="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 font-bold text-base py-3 px-6 rounded-lg w-full sm:w-auto">
                      <a href="tel:7137302782" className="flex items-center justify-center">
                        <Phone className="w-5 h-5 mr-2" />
                        Contact Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View Full Map Link */}
        <div className="text-center mt-8 md:mt-10">
          <Link
            href="/service-areas"
            className="relative inline-flex items-center gap-3 text-blue-300 hover:text-blue-200 font-bold text-base sm:text-lg md:text-xl transition-all group px-6 py-3 rounded-lg hover:bg-white/10"
          >
            <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="underline decoration-blue-300/50 group-hover:decoration-blue-200">
              View our complete service area map
            </span>
            <svg className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
