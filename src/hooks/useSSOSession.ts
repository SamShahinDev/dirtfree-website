// SSO Session Hook
// Manages SSO session state on the website

'use client';

import { useEffect, useState } from 'react';

// ============================================================================
// Types
// ============================================================================

export interface SSOSession {
  userId: string;
  customerId: string;
  name: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  loyaltyPoints?: number;
  loyaltyTier?: string;
  authenticatedAt: number;
  expiresAt: number;
}

export interface SSOSessionState {
  session: SSOSession | null;
  loading: boolean;
  isAuthenticated: boolean;
  isExpired: boolean;
  logout: () => void;
  refresh: () => void;
}

// ============================================================================
// useSSOSession Hook
// ============================================================================

/**
 * Hook to manage SSO session state
 *
 * @returns SSOSessionState object with session data and helper functions
 *
 * @example
 * ```typescript
 * function MyComponent() {
 *   const { session, isAuthenticated, logout } = useSSOSession();
 *
 *   if (isAuthenticated) {
 *     return <p>Welcome, {session.firstName}!</p>;
 *   }
 *
 *   return <p>Please sign in</p>;
 * }
 * ```
 */
export function useSSOSession(): SSOSessionState {
  const [session, setSession] = useState<SSOSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [isExpired, setIsExpired] = useState(false);

  // ==========================================================================
  // Load Session from localStorage
  // ==========================================================================

  const loadSession = () => {
    try {
      const storedSession = localStorage.getItem('sso_session');

      if (!storedSession) {
        setSession(null);
        setIsExpired(false);
        setLoading(false);
        return;
      }

      const parsed: SSOSession = JSON.parse(storedSession);

      // Check if session is expired
      const now = Date.now();
      if (parsed.expiresAt <= now) {
        // Session expired - clear it
        localStorage.removeItem('sso_session');
        localStorage.removeItem('sso_authenticated');
        setSession(null);
        setIsExpired(true);
        setLoading(false);
        return;
      }

      // Session is valid
      setSession(parsed);
      setIsExpired(false);
      setLoading(false);
    } catch (error) {
      console.error('Error loading SSO session:', error);
      // Clear corrupted session data
      localStorage.removeItem('sso_session');
      localStorage.removeItem('sso_authenticated');
      setSession(null);
      setIsExpired(false);
      setLoading(false);
    }
  };

  // ==========================================================================
  // Initialize on Mount
  // ==========================================================================

  useEffect(() => {
    loadSession();

    // Listen for storage changes (logout in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'sso_session' || e.key === 'sso_authenticated') {
        loadSession();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // ==========================================================================
  // Auto-refresh to check expiration
  // ==========================================================================

  useEffect(() => {
    if (!session) return;

    // Check expiration every minute
    const interval = setInterval(() => {
      const now = Date.now();
      if (session.expiresAt <= now) {
        logout();
      }
    }, 60000); // 1 minute

    return () => clearInterval(interval);
  }, [session]);

  // ==========================================================================
  // Helper Functions
  // ==========================================================================

  /**
   * Logout - Clear session data
   */
  const logout = () => {
    localStorage.removeItem('sso_session');
    localStorage.removeItem('sso_authenticated');
    setSession(null);
    setIsExpired(false);
  };

  /**
   * Refresh - Reload session from localStorage
   */
  const refresh = () => {
    loadSession();
  };

  // ==========================================================================
  // Return State
  // ==========================================================================

  return {
    session,
    loading,
    isAuthenticated: !!session && !isExpired,
    isExpired,
    logout,
    refresh,
  };
}

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Check if user is authenticated (quick check)
 * @returns boolean
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;

  const flag = localStorage.getItem('sso_authenticated');
  if (!flag) return false;

  // Double-check expiration
  const session = localStorage.getItem('sso_session');
  if (!session) return false;

  try {
    const parsed = JSON.parse(session);
    return parsed.expiresAt > Date.now();
  } catch {
    return false;
  }
}

/**
 * Get current session (if any)
 * @returns SSOSession | null
 */
export function getCurrentSession(): SSOSession | null {
  if (typeof window === 'undefined') return null;

  try {
    const session = localStorage.getItem('sso_session');
    if (!session) return null;

    const parsed = JSON.parse(session);

    // Check expiration
    if (parsed.expiresAt <= Date.now()) {
      localStorage.removeItem('sso_session');
      localStorage.removeItem('sso_authenticated');
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

/**
 * Get time until session expires
 * @returns number (milliseconds) or null if not authenticated
 */
export function getTimeUntilExpiration(): number | null {
  const session = getCurrentSession();
  if (!session) return null;

  return Math.max(0, session.expiresAt - Date.now());
}

/**
 * Check if session will expire soon
 * @param thresholdMinutes - Minutes before expiration to consider "soon" (default: 5)
 * @returns boolean
 */
export function isExpiringSoon(thresholdMinutes: number = 5): boolean {
  const timeRemaining = getTimeUntilExpiration();
  if (timeRemaining === null) return false;

  const thresholdMs = thresholdMinutes * 60 * 1000;
  return timeRemaining <= thresholdMs;
}
