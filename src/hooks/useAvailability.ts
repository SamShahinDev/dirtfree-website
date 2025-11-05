// src/hooks/useAvailability.ts

import { useState, useEffect, useCallback, useRef } from 'react';
import { useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import { fetchAvailability, AvailabilityResponse } from '@/lib/api/availability';
import { CacheManager } from '@/lib/utils/cache';
import { debounce } from '@/lib/utils/debounce';

interface UseAvailabilityOptions {
  zipCode?: string;
  serviceType?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  autoRefresh?: boolean;
  refreshInterval?: number;
  enabled?: boolean;
  staleTime?: number;
}

interface UseAvailabilityReturn {
  availability: Record<string, AvailabilityResponse>;
  loading: boolean;
  error: string | null;
  fetchAvailability: (date: Date) => Promise<AvailabilityResponse>;
  refreshAvailability: () => void;
  clearCache: () => void;
  isRefreshing: boolean;
  lastUpdated: Date | null;
}

interface CachedAvailability {
  data: AvailabilityResponse;
  timestamp: number;
  zipCode?: string;
  serviceType?: string;
}

// Cache configuration
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const STALE_TIME = 2 * 60 * 1000; // 2 minutes
const RETRY_ATTEMPTS = 3;
const RETRY_DELAY = 1000; // 1 second

// Global cache instance for availability data
const availabilityCache = new CacheManager<CachedAvailability>({
  ttl: CACHE_TTL,
  maxSize: 1000,
});

// Track in-flight requests to prevent duplicates
const requestTracker = new Map<string, Promise<AvailabilityResponse>>();

export const useAvailability = (options: UseAvailabilityOptions = {}): UseAvailabilityReturn => {
  const {
    zipCode,
    serviceType,
    dateRange,
    autoRefresh = true,
    refreshInterval = 300000, // 5 minutes
    enabled = true,
    staleTime = STALE_TIME,
  } = options;

  const queryClient = useQueryClient();
  const [availability, setAvailability] = useState<Record<string, AvailabilityResponse>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout>();
  const retryCountRef = useRef<Record<string, number>>({});

  // Generate cache key for availability request
  const generateCacheKey = useCallback((date: Date, zip?: string, service?: string): string => {
    const dateKey = date.toISOString().split('T')[0];
    return `availability:${dateKey}:${zip || 'all'}:${service || 'all'}`;
  }, []);

  // Generate query key for React Query
  const generateQueryKey = useCallback((date?: Date) => {
    const baseKey = ['availability', zipCode, serviceType];
    return date ? [...baseKey, date.toISOString().split('T')[0]] : baseKey;
  }, [zipCode, serviceType]);

  // Check if cached data is still valid
  const isCacheValid = useCallback((cachedItem: CachedAvailability): boolean => {
    const now = Date.now();
    const isWithinTTL = (now - cachedItem.timestamp) < CACHE_TTL;
    const hasMatchingContext = 
      cachedItem.zipCode === zipCode && cachedItem.serviceType === serviceType;
    
    return isWithinTTL && hasMatchingContext;
  }, [zipCode, serviceType]);

  // Fetch availability with caching and deduplication
  const fetchAvailabilityWithCache = useCallback(async (date: Date): Promise<AvailabilityResponse> => {
    const cacheKey = generateCacheKey(date, zipCode, serviceType);
    
    // Check cache first
    const cachedData = availabilityCache.get(cacheKey);
    if (cachedData && isCacheValid(cachedData)) {
      return cachedData.data;
    }

    // Check if request is already in flight
    if (requestTracker.has(cacheKey)) {
      return requestTracker.get(cacheKey)!;
    }

    // Create new request with retry logic
    const request = async (): Promise<AvailabilityResponse> => {
      const maxRetries = RETRY_ATTEMPTS;
      let lastError: Error | null = null;

      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
          const response = await fetchAvailability({
            date,
            zipCode,
            serviceType,
          });

          // Cache successful response
          availabilityCache.set(cacheKey, {
            data: response,
            timestamp: Date.now(),
            zipCode,
            serviceType,
          });

          // Reset retry count on success
          delete retryCountRef.current[cacheKey];
          
          return response;
        } catch (error) {
          lastError = error as Error;
          
          // Don't retry on client errors (4xx)
          if (error instanceof Error && error.message.includes('400')) {
            break;
          }

          if (attempt < maxRetries) {
            // Exponential backoff
            const delay = RETRY_DELAY * Math.pow(2, attempt - 1);
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        }
      }

      // Track retry count
      retryCountRef.current[cacheKey] = (retryCountRef.current[cacheKey] || 0) + 1;
      
      throw lastError || new Error('Failed to fetch availability after retries');
    };

    // Store the promise to prevent duplicate requests
    const requestPromise = request().finally(() => {
      requestTracker.delete(cacheKey);
    });

    requestTracker.set(cacheKey, requestPromise);
    
    return requestPromise;
  }, [zipCode, serviceType, generateCacheKey, isCacheValid]);

  // React Query configuration
  const queryOptions: UseQueryOptions<Record<string, AvailabilityResponse>, Error> = {
    queryKey: generateQueryKey(),
    queryFn: async () => {
      if (!dateRange) {
        return {};
      }

      const { start, end } = dateRange;
      const dates: Date[] = [];
      const current = new Date(start);
      
      // Generate array of dates in range
      while (current <= end) {
        dates.push(new Date(current));
        current.setDate(current.getDate() + 1);
      }

      // Fetch availability for all dates concurrently
      const results = await Promise.allSettled(
        dates.map(date => fetchAvailabilityWithCache(date))
      );

      const availabilityMap: Record<string, AvailabilityResponse> = {};
      
      results.forEach((result, index) => {
        const dateKey = dates[index].toISOString().split('T')[0];
        if (result.status === 'fulfilled') {
          availabilityMap[dateKey] = result.value;
        } else {
          // Handle individual date failures gracefully
          console.warn(`Failed to fetch availability for ${dateKey}:`, result.reason);
        }
      });

      setLastUpdated(new Date());
      return availabilityMap;
    },
    enabled: enabled && !!dateRange,
    staleTime,
    refetchOnWindowFocus: autoRefresh,
    refetchInterval: autoRefresh ? refreshInterval : false,
    retry: (failureCount, error) => {
      // Don't retry client errors
      if (error.message.includes('400')) {
        return false;
      }
      return failureCount < RETRY_ATTEMPTS;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  };

  // Main query
  const {
    data = {},
    isLoading,
    error,
    refetch,
    isFetching,
  } = useQuery(queryOptions);

  // Update local state when query data changes
  useEffect(() => {
    setAvailability(data);
  }, [data]);

  // Individual date fetcher with optimistic updates
  const fetchAvailability = useCallback(async (date: Date): Promise<AvailabilityResponse> => {
    const dateKey = date.toISOString().split('T')[0];
    
    try {
      // Optimistic update - set loading state
      setAvailability(prev => ({
        ...prev,
        [dateKey]: { 
          ...prev[dateKey], 
          loading: true 
        } as AvailabilityResponse,
      }));

      const result = await fetchAvailabilityWithCache(date);
      
      // Update state with successful result
      setAvailability(prev => ({
        ...prev,
        [dateKey]: result,
      }));

      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: generateQueryKey(date) });

      setLastUpdated(new Date());
      return result;
    } catch (error) {
      // Revert optimistic update on error
      setAvailability(prev => {
        const updated = { ...prev };
        if (updated[dateKey]?.loading) {
          delete updated[dateKey];
        }
        return updated;
      });
      
      throw error;
    }
  }, [fetchAvailabilityWithCache, queryClient, generateQueryKey]);

  // Debounced refresh function
  const debouncedRefresh = useCallback(
    debounce(async () => {
      setIsRefreshing(true);
      try {
        await refetch();
      } finally {
        setIsRefreshing(false);
      }
    }, 300),
    [refetch]
  );

  // Refresh availability data
  const refreshAvailability = useCallback(() => {
    debouncedRefresh();
  }, [debouncedRefresh]);

  // Clear all cached data
  const clearCache = useCallback(() => {
    availabilityCache.clear();
    requestTracker.clear();
    retryCountRef.current = {};
    queryClient.invalidateQueries({ queryKey: ['availability'] });
    setAvailability({});
    setLastUpdated(null);
  }, [queryClient]);

  // Setup auto-refresh
  useEffect(() => {
    if (!autoRefresh || !refreshInterval) return;

    refreshTimeoutRef.current = setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshAvailability();
      }
    }, refreshInterval);

    return () => {
      if (refreshTimeoutRef.current) {
        clearInterval(refreshTimeoutRef.current);
      }
    };
  }, [autoRefresh, refreshInterval, refreshAvailability]);

  // Handle visibility change for smart refreshing
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && autoRefresh) {
        // Check if data is stale
        const now = Date.now();
        const isStale = lastUpdated && (now - lastUpdated.getTime()) > staleTime;
        
        if (isStale) {
          refreshAvailability();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [autoRefresh, lastUpdated, staleTime, refreshAvailability]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (refreshTimeoutRef.current) {
        clearInterval(refreshTimeoutRef.current);
      }
    };
  }, []);

  return {
    availability,
    loading: isLoading || isFetching,
    error: error?.message || null,
    fetchAvailability,
    refreshAvailability,
    clearCache,
    isRefreshing,
    lastUpdated,
  };
};

// Hook for single date availability (optimized for individual date checks)
export const useSingleAvailability = (
  date: Date | null, 
  options: Omit<UseAvailabilityOptions, 'dateRange'> = {}
) => {
  const {
    availability,
    loading,
    error,
    fetchAvailability,
    refreshAvailability,
    clearCache,
  } = useAvailability({
    ...options,
    dateRange: date ? { start: date, end: date } : undefined,
    enabled: !!date && options.enabled !== false,
  });

  const dateKey = date?.toISOString().split('T')[0];
  const singleAvailability = dateKey ? availability[dateKey] : null;

  return {
    availability: singleAvailability,
    loading,
    error,
    fetchAvailability: date ? () => fetchAvailability(date) : async () => null,
    refreshAvailability,
    clearCache,
  };
};

export default useAvailability;