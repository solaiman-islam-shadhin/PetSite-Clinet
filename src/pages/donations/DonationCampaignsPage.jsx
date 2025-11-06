import { useState } from 'react';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import { DonationCardSkeleton } from '../../components/ui/LoadingSkeleton';
import DonationCard from './components/DonationCard';

const DonationCampaignsPage = () => {
  const fetchDonations = async ({ pageParam = 1 }) => {
    // Mock API response for demonstration
    const mockDonations = Array.from({ length: 9 }, (_, i) => ({
      id: (pageParam - 1) * 9 + i + 1,
      petName: `Pet ${(pageParam - 1) * 9 + i + 1}`,
      petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`,
      maxAmount: Math.floor(Math.random() * 5000) + 1000,
      donatedAmount: Math.floor(Math.random() * 3000),
      description: 'Help provide medical care and support for this loving pet.',
      lastDate: i === 0 ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] : new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      owner: {
        name: 'Pet Owner',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
      },
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      paused: false,
    }));

    return {
      donations: mockDonations,
      nextPage: pageParam < 5 ? pageParam + 1 : null, // Simulate 5 pages max
    };
  };

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
    ref,
  } = useInfiniteScroll(['donations'], fetchDonations);

  const allDonations = data?.pages?.flatMap(page => page.donations) || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Donation Campaigns
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Help provide medical care, shelter, and support for pets in need. Every donation makes a difference.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {allDonations.length}
            </div>
            <div className="text-gray-600 dark:text-gray-400">Active Campaigns</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
              $45,230
            </div>
            <div className="text-gray-600 dark:text-gray-400">Total Raised</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              1,250
            </div>
            <div className="text-gray-600 dark:text-gray-400">Pets Helped</div>
          </div>
        </div>

        {/* Results */}
        {status === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(9)].map((_, i) => (
              <DonationCardSkeleton key={i} />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="text-center py-12">
            <p className="text-red-600 dark:text-red-400">
              Error loading donation campaigns: {error?.message}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allDonations.map((donation) => (
                <DonationCard key={donation.id} donation={donation} />
              ))}
            </div>

            {/* Loading more indicator */}
            {isFetchingNextPage && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {[...Array(3)].map((_, i) => (
                  <DonationCardSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Infinite scroll trigger */}
            <div ref={ref} className="h-10 mt-8" />

            {/* No more results */}
            {!hasNextPage && allDonations.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400">
                  You've seen all donation campaigns. Check back later for new campaigns!
                </p>
              </div>
            )}

            {/* No results */}
            {allDonations.length === 0 && !isFetching && (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  No donation campaigns available at the moment.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DonationCampaignsPage;