import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll';
import { PetCardSkeleton } from '../../components/ui/LoadingSkeleton';
import PetCard from './components/PetCard';
import api from '../../services/api';

const PetListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  
  const categories = ['All', 'Dogs', 'Cats', 'Rabbits', 'Birds', 'Fish', 'Others'];

  const fetchPets = async ({ pageParam = 1 }) => {
    const params = new URLSearchParams({
      page: pageParam,
      limit: 9,
      ...(searchTerm && { search: searchTerm }),
      ...(selectedCategory && selectedCategory !== 'All' && { category: selectedCategory }),
    });

    // Mock API response for demonstration
    const mockPets = Array.from({ length: 9 }, (_, i) => ({
      id: (pageParam - 1) * 9 + i + 1,
      name: `Pet ${(pageParam - 1) * 9 + i + 1}`,
      age: `${Math.floor(Math.random() * 5) + 1} years`,
      category: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
      location: 'Sample City, ST',
      image: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`,
      description: 'A loving pet looking for a forever home.',
      adopted: false,
    }));

    return {
      pets: mockPets,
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
  } = useInfiniteScroll(['pets', searchTerm, selectedCategory], fetchPets);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory && selectedCategory !== 'All') params.set('category', selectedCategory);
    setSearchParams(params);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (category && category !== 'All') params.set('category', category);
    setSearchParams(params);
  };

  const allPets = data?.pages?.flatMap(page => page.pets) || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Your Perfect Pet
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse through our collection of loving pets waiting for their forever homes
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search pets by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <button
              type="submit"
              className="btn-primary px-6 py-2 whitespace-nowrap"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </button>
          </form>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category || (category === 'All' && !selectedCategory)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {status === 'loading' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(9)].map((_, i) => (
              <PetCardSkeleton key={i} />
            ))}
          </div>
        ) : status === 'error' ? (
          <div className="text-center py-12">
            <p className="text-red-600 dark:text-red-400">
              Error loading pets: {error?.message}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allPets.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>

            {/* Loading more indicator */}
            {isFetchingNextPage && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {[...Array(3)].map((_, i) => (
                  <PetCardSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Infinite scroll trigger */}
            <div ref={ref} className="h-10 mt-8" />

            {/* No more results */}
            {!hasNextPage && allPets.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400">
                  You've seen all available pets. Check back later for new additions!
                </p>
              </div>
            )}

            {/* No results */}
            {allPets.length === 0 && !isFetching && (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  No pets found matching your criteria. Try adjusting your search or filters.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default PetListingPage;