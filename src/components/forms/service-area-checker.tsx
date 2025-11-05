'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FormZipInput } from './form-zip-input';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

export interface ServiceAreaInfo {
  isServed: boolean;
  zoneName: string;
  estimatedArrival: string;
  pricing?: {
    basePrice: number;
    priceModifier: number;
  };
  nearestOffice: string;
  restrictions?: string[];
}

export interface ServiceAreaCheckerProps {
  variant?: 'inline' | 'standalone' | 'modal';
  onAreaConfirmed?: (zipCode: string, areaInfo: ServiceAreaInfo) => void;
  onAreaUnavailable?: (zipCode: string, suggestions: string[]) => void;
  className?: string;
}

interface CheckResult extends ServiceAreaInfo {
  zipCode: string;
  suggestions?: string[];
}

// Mock service area data - replace with actual API integration
const SERVICE_AREAS = {
  '77001': { zoneName: 'Downtown Houston', office: 'Main Street Office', arrivalTime: '30-45 minutes' },
  '77002': { zoneName: 'Downtown Houston', office: 'Main Street Office', arrivalTime: '30-45 minutes' },
  '77019': { zoneName: 'River Oaks', office: 'Westheimer Office', arrivalTime: '25-40 minutes' },
  '77056': { zoneName: 'Galleria', office: 'Westheimer Office', arrivalTime: '20-35 minutes' },
  '77024': { zoneName: 'Memorial', office: 'Westheimer Office', arrivalTime: '25-40 minutes' },
  '77057': { zoneName: 'Galleria', office: 'Westheimer Office', arrivalTime: '20-35 minutes' },
  '77079': { zoneName: 'West Houston', office: 'Westheimer Office', arrivalTime: '35-50 minutes' },
  '77005': { zoneName: 'Medical Center', office: 'Main Street Office', arrivalTime: '25-40 minutes' },
};

const NEARBY_SUGGESTIONS: Record<string, string[]> = {
  '77003': ['77001', '77002', '77005'],
  '77004': ['77005', '77001', '77019'],
  '77006': ['77019', '77005', '77002'],
  '77025': ['77019', '77005', '77024'],
};

export function ServiceAreaChecker({
  variant = 'standalone',
  onAreaConfirmed,
  onAreaUnavailable,
  className
}: ServiceAreaCheckerProps) {
  const router = useRouter();
  const [zipCode, setZipCode] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [isUsingLocation, setIsUsingLocation] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  // Check if ZIP code is valid (5 digits)
  const isValidZip = zipCode.length === 5 && /^\d{5}$/.test(zipCode);

  // Simulate API call to check service area
  const checkServiceArea = useCallback(async (zip: string): Promise<CheckResult> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const serviceArea = SERVICE_AREAS[zip as keyof typeof SERVICE_AREAS];
    
    if (serviceArea) {
      return {
        zipCode: zip,
        isServed: true,
        zoneName: serviceArea.zoneName,
        estimatedArrival: serviceArea.arrivalTime,
        nearestOffice: serviceArea.office,
        pricing: {
          basePrice: 150,
          priceModifier: 1.0
        }
      };
    } else {
      return {
        zipCode: zip,
        isServed: false,
        zoneName: '',
        estimatedArrival: '',
        nearestOffice: '',
        suggestions: NEARBY_SUGGESTIONS[zip] || []
      };
    }
  }, []);

  // Handle manual ZIP code check
  const handleCheck = useCallback(async () => {
    if (!isValidZip) return;

    setIsChecking(true);
    setLocationError(null);

    try {
      const checkResult = await checkServiceArea(zipCode);
      setResult(checkResult);

      if (checkResult.isServed && onAreaConfirmed) {
        onAreaConfirmed(zipCode, checkResult);
      } else if (!checkResult.isServed && onAreaUnavailable) {
        onAreaUnavailable(zipCode, checkResult.suggestions || []);
      }
    } catch (error) {
      console.error('Error checking service area:', error);
      setLocationError('Unable to check service area. Please try again.');
    } finally {
      setIsChecking(false);
    }
  }, [zipCode, isValidZip, checkServiceArea, onAreaConfirmed, onAreaUnavailable]);

  // Convert coordinates to ZIP code (mock implementation)
  const getZipFromCoordinates = useCallback(async (lat: number, lng: number): Promise<string> => {
    // In a real implementation, use a geocoding service like Google Maps or MapBox
    // This is a simplified mock
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock Houston area ZIP codes based on rough coordinates
    if (lat >= 29.7 && lat <= 29.8 && lng >= -95.4 && lng <= -95.3) {
      return '77001'; // Downtown area
    } else if (lat >= 29.7 && lat <= 29.8 && lng >= -95.5 && lng <= -95.4) {
      return '77019'; // River Oaks area
    } else if (lat >= 29.6 && lat <= 29.7 && lng >= -95.5 && lng <= -95.4) {
      return '77056'; // Galleria area
    }
    
    return '77003'; // Default to an unserved area for demo
  }, []);

  // Handle geolocation
  const handleUseLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    setIsUsingLocation(true);
    setLocationError(null);

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: 10000,
          enableHighAccuracy: true
        });
      });

      const { latitude, longitude } = position.coords;
      const detectedZip = await getZipFromCoordinates(latitude, longitude);
      
      setZipCode(detectedZip);
      
      // Automatically check the detected ZIP
      const checkResult = await checkServiceArea(detectedZip);
      setResult(checkResult);

      if (checkResult.isServed && onAreaConfirmed) {
        onAreaConfirmed(detectedZip, checkResult);
      } else if (!checkResult.isServed && onAreaUnavailable) {
        onAreaUnavailable(detectedZip, checkResult.suggestions || []);
      }

    } catch (error) {
      console.error('Geolocation error:', error);
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError('Location access denied. Please enter your ZIP code manually.');
            break;
          case error.POSITION_UNAVAILABLE:
            setLocationError('Location unavailable. Please enter your ZIP code manually.');
            break;
          case error.TIMEOUT:
            setLocationError('Location request timed out. Please enter your ZIP code manually.');
            break;
          default:
            setLocationError('Unable to get your location. Please enter your ZIP code manually.');
        }
      } else {
        setLocationError('Unable to detect your location. Please enter your ZIP code manually.');
      }
    } finally {
      setIsUsingLocation(false);
    }
  }, [checkServiceArea, getZipFromCoordinates, onAreaConfirmed, onAreaUnavailable]);

  // Handle suggested ZIP code selection
  const handleSuggestionClick = useCallback((suggestedZip: string) => {
    setZipCode(suggestedZip);
    setResult(null);
  }, []);

  // Handle Enter key in ZIP input
  const handleZipEnter = useCallback(() => {
    if (isValidZip && !isChecking) {
      handleCheck();
    }
  }, [isValidZip, isChecking, handleCheck]);

  // Clear results when ZIP code changes
  useEffect(() => {
    setResult(null);
    setLocationError(null);
  }, [zipCode]);

  const containerClasses = cn(
    'service-area-checker',
    {
      'w-full max-w-lg': variant === 'inline',
      'w-full max-w-2xl mx-auto': variant === 'standalone',
      'w-full max-w-md': variant === 'modal'
    },
    className
  );

  return (
    <div className={containerClasses}>
      {variant !== 'inline' && (
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold mb-2">
            Serving Greater Houston & Surrounding Areas
          </h3>
          <p className="text-gray-600">
            Enter your ZIP code to check availability and get estimated arrival time
          </p>
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <FormZipInput
          name="zipCode"
          placeholder="Enter ZIP code"
          value={zipCode}
          onChange={setZipCode}
          onEnter={handleZipEnter}
          className="flex-1"
          disabled={isChecking || isUsingLocation}
        />
        
        <Button 
          onClick={handleCheck}
          loading={isChecking}
          disabled={!isValidZip || isUsingLocation}
          className="whitespace-nowrap"
        >
          Check Availability
        </Button>
      </div>
      
      {/* Location Services Option */}
      <div className="text-center mt-3">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={handleUseLocation}
          disabled={!navigator.geolocation || isChecking || isUsingLocation}
          loading={isUsingLocation}
        >
          📍 Use My Current Location
        </Button>
      </div>

      {/* Location Error */}
      {locationError && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{locationError}</p>
        </div>
      )}
      
      {/* Results Display */}
      {result && (
        <div className={cn(
          'mt-6 p-4 rounded-lg transition-all duration-200',
          result.isServed 
            ? 'bg-green-50 border border-green-200' 
            : 'bg-yellow-50 border border-yellow-200'
        )}>
          {result.isServed ? (
            <div className="text-center">
              <div className="text-green-700 font-medium mb-2">
                ✅ Great news! We serve your area.
              </div>
              <div className="text-sm text-green-600 mb-4 space-y-1">
                <div>Zone: <span className="font-medium">{result.zoneName}</span></div>
                <div>Estimated arrival: <span className="font-medium">{result.estimatedArrival}</span></div>
                {result.nearestOffice && (
                  <div>Nearest office: <span className="font-medium">{result.nearestOffice}</span></div>
                )}
                {result.restrictions && result.restrictions.length > 0 && (
                  <div className="mt-2 text-xs">
                    <div className="font-medium">Service notes:</div>
                    <ul className="list-disc list-inside">
                      {result.restrictions.map((restriction, index) => (
                        <li key={index}>{restriction}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <Button onClick={() => router.push('/book')} className="w-full sm:w-auto">
                Book Your Appointment →
              </Button>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-yellow-700 font-medium mb-2">
                ⚠️ We don't currently serve {result.zipCode}
              </div>
              {result.suggestions && result.suggestions.length > 0 ? (
                <div className="text-sm text-yellow-600 mb-4">
                  <p className="mb-2">But we do serve nearby areas:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {result.suggestions.map(zip => (
                      <button 
                        key={zip}
                        onClick={() => handleSuggestionClick(zip)}
                        className="px-3 py-1 bg-white rounded border hover:bg-gray-50 
                                 transition-colors text-gray-700 hover:text-gray-900
                                 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      >
                        {zip}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-sm text-yellow-600 mb-4">
                  We're constantly expanding our service area. Contact us to learn about future availability.
                </div>
              )}
              <Button 
                variant="outline" 
                onClick={() => router.push('/contact')}
                className="w-full sm:w-auto"
              >
                Contact Us About Your Area
              </Button>
            </div>
          )}
        </div>
      )}
      
      {/* Service Area Map Link */}
      <div className="text-center mt-4">
        <a 
          href="/service-areas" 
          className="text-sm text-blue-600 hover:underline focus:outline-none focus:ring-2 
                   focus:ring-blue-500 rounded"
        >
          View complete service area map →
        </a>
      </div>
    </div>
  );
}

export default ServiceAreaChecker;