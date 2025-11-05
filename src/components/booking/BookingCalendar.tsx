import { useState, useEffect, useCallback } from 'react';
import { getAvailability } from '@/lib/api/availability';

interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  available: boolean;
  technicianId?: string;
  estimatedDuration: number;
}

interface AvailabilityResponse {
  date: string;
  timeSlots: TimeSlot[];
  status: 'available' | 'limited' | 'booked' | 'closed';
  message?: string;
}

interface UseAvailabilityOptions {
  selectedService?: string;
  zipCode?: string;
}

export function useAvailability(options: UseAvailabilityOptions = {}) {
  const [availabilityCache, setAvailabilityCache] = useState<Map<string, AvailabilityResponse>>(new Map());
  const [loadingDates, setLoadingDates] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  const fetchAvailability = useCallback(async (date: Date): Promise<AvailabilityResponse | null> => {
    const dateKey = date.toISOString().split('T')[0];
    
    // Return cached data if available
    if (availabilityCache.has(dateKey)) {
      return availabilityCache.get(dateKey)!;
    }

    // Prevent duplicate requests
    if (loadingDates.has(dateKey)) {
      return null;
    }

    setLoadingDates(prev => new Set([...prev, dateKey]));
    setError(null);

    try {
      const availability = await getAvailability({
        date: dateKey,
        serviceType: options.selectedService,
        zipCode: options.zipCode,
      });

      setAvailabilityCache(prev => new Map([...prev, [dateKey, availability]]));
      return availability;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch availability');
      return null;
    } finally {
      setLoadingDates(prev => {
        const next = new Set(prev);
        next.delete(dateKey);
        return next;
      });
    }
  }, [availabilityCache, loadingDates, options.selectedService, options.zipCode]);

  const batchFetchAvailability = useCallback(async (dates: Date[]) => {
    const promises = dates.map(date => fetchAvailability(date));
    await Promise.allSettled(promises);
  }, [fetchAvailability]);

  const getAvailabilityForDate = useCallback((date: Date): AvailabilityResponse | null => {
    const dateKey = date.toISOString().split('T')[0];
    return availabilityCache.get(dateKey) || null;
  }, [availabilityCache]);

  const isDateLoading = useCallback((date: Date): boolean => {
    const dateKey = date.toISOString().split('T')[0];
    return loadingDates.has(dateKey);
  }, [loadingDates]);

  // Clear cache when dependencies change
  useEffect(() => {
    setAvailabilityCache(new Map());
    setError(null);
  }, [options.selectedService, options.zipCode]);

  return {
    fetchAvailability,
    batchFetchAvailability,
    getAvailabilityForDate,
    isDateLoading,
    error,
    clearError: () => setError(null),
  };
}