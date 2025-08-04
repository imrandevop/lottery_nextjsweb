// lottery-app-nextjs\src\app\page.js
export const dynamic = 'force-dynamic';
import { Suspense } from 'react';
import { headers } from 'next/headers';
import KeralaLotteryApp from './components/KeralaLotteryApp';
import { fetchLotteryListSSR, fetchLotteryResultSSR } from '@/lib/lotteryAPI';
import { getDeviceType } from '@/lib/utils';

// Loading component
function LotteryLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-2.5">
      <div className="min-h-[calc(100vh-20px)] bg-red-50 dark:bg-gray-800 rounded-xl overflow-hidden">
        {/* Header Skeleton */}
        <div className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-6xl mx-auto px-5 py-4">
            <div className="flex justify-between items-center">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 animate-pulse"></div>
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-24 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Main Content Skeleton */}
        <div className="max-w-6xl mx-auto flex min-h-[calc(100vh-100px)]">
          {/* Sidebar Skeleton */}
          <aside className="hidden md:block w-80 bg-white dark:bg-gray-700 mt-5 mx-2.5 rounded-lg">
            <div className="p-5 space-y-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="p-3 bg-gray-100 dark:bg-gray-600 rounded-lg animate-pulse">
                  <div className="h-4 bg-gray-300 dark:bg-gray-500 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-500 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-5">
            <div className="space-y-4">
              {/* Hero Section Skeleton */}
              <div className="bg-white dark:bg-gray-700 rounded-xl p-6 animate-pulse">
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
              </div>

              {/* Prize Cards Skeleton */}
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-700 rounded-xl overflow-hidden animate-pulse">
                  <div className="h-12 bg-primary-500 mb-4"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3"></div>
                    <div className="grid grid-cols-3 gap-3">
                      {[...Array(6)].map((_, j) => (
                        <div key={j} className="h-12 bg-gray-100 dark:bg-gray-600 rounded"></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

// Error component
function LotteryError({ error }) {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-2.5 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center max-w-md">
        <div className="text-red-500 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Unable to Connect to Server
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          The lottery server is not available. Please make sure your backend API is running.
        </p>
        <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
          <p>Expected API URL: http://localhost:8000/api</p>
          <p>Or: https://sea-lion-app-begbw.ondigitalocean.app/api</p>
        </div>
      </div>
    </div>
  );
}

// Main page component with SSR
export default async function HomePage() {
  let initialData = null;
  let error = null;
  let userAgent = '';

  try {
    // Get user agent for device detection - FIXED for Next.js 15
    const headersList = await headers();
    userAgent = headersList.get('user-agent') || '';

    // For now, we'll skip the SSR data fetching since the API isn't available
    // This will allow the app to load and fetch data client-side
    console.log('SSR: Skipping initial data fetch - will load client-side');
    
  } catch (err) {
    console.error('Error in SSR:', err);
    // Don't set error here - let the app load and handle it client-side
  }

  return (
    <Suspense fallback={<LotteryLoadingSkeleton />}>
      <KeralaLotteryApp 
        initialData={initialData} 
        userAgent={userAgent}
      />
    </Suspense>
  );
}

// Simplified metadata generation - don't fetch data during build
export async function generateMetadata() {
  return {
    title: 'Lotto Kerala Lottery Results',
    description: 'Get the latest Kerala lottery results, winning numbers, and prize information.',
  };
}