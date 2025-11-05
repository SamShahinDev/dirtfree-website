// SSO Callback Page
// Handles SSO authentication from Customer Portal

'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Loader2, AlertCircle } from 'lucide-react';

// ============================================================================
// SSO Callback Component
// ============================================================================

function SSOCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('Verifying authentication...');

  useEffect(() => {
    async function handleSSOCallback() {
      try {
        // ====================================================================
        // 1. Get Token from URL
        // ====================================================================

        const token = searchParams.get('token');

        if (!token) {
          setError('No authentication token provided');
          return;
        }

        setStatus('Verifying token with portal...');

        // ====================================================================
        // 2. Verify Token with Portal
        // ====================================================================

        const portalUrl =
          process.env.NEXT_PUBLIC_PORTAL_URL || 'https://portal.dirtfreecarpet.com';

        const response = await fetch(`${portalUrl}/api/auth/sso/verify`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'SSO verification failed');
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || 'Authentication failed');
        }

        setStatus('Creating session...');

        // ====================================================================
        // 3. Store Session Data in localStorage
        // ====================================================================

        const sessionData = {
          userId: data.userId,
          customerId: data.customerId,
          name: data.name,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          loyaltyPoints: data.loyaltyPoints,
          loyaltyTier: data.loyaltyTier,
          authenticatedAt: Date.now(),
          expiresAt: Date.now() + 60 * 60 * 1000, // 1 hour from now
        };

        localStorage.setItem('sso_session', JSON.stringify(sessionData));

        // Also store a flag for quick checks
        localStorage.setItem('sso_authenticated', 'true');

        setStatus('Redirecting...');

        // ====================================================================
        // 4. Redirect to Intended Page
        // ====================================================================

        // Get return path from URL params
        const returnPath = searchParams.get('return_path') || '/';

        // Small delay to show success state
        setTimeout(() => {
          router.push(returnPath);
        }, 500);
      } catch (error) {
        console.error('SSO error:', error);
        setError(error instanceof Error ? error.message : 'Authentication failed');
        setStatus('');
      }
    }

    handleSSOCallback();
  }, [searchParams, router]);

  // ==========================================================================
  // Error State
  // ==========================================================================

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md">
          <div className="rounded-lg border border-red-200 bg-white p-8 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="rounded-full bg-red-100 p-3 mb-4">
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Authentication Failed
              </h1>
              <p className="text-slate-600 mb-6">{error}</p>
              <div className="flex gap-3">
                <a
                  href="/"
                  className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
                >
                  Return to Home
                </a>
                <a
                  href={process.env.NEXT_PUBLIC_PORTAL_URL || '#'}
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Back to Portal
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // Loading State
  // ==========================================================================

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Signing you in...</h2>
        <p className="text-slate-600">{status}</p>
      </div>
    </div>
  );
}

// ============================================================================
// Main Page Component with Suspense
// ============================================================================

export default function SSOCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin mx-auto text-blue-600 mb-4" />
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      }
    >
      <SSOCallbackContent />
    </Suspense>
  );
}
