import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, MapPin, Calendar, User, Phone, Mail, ArrowLeft, Share2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import AdoptionModal from './components/AdoptionModal';
import toast from 'react-hot-toast';

const PetDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [showAdoptionModal, setShowAdoptionModal] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Mock pet data - replace with actual API call
  const { data: pet, isLoading, error } = useQuery({
    queryKey: ['pet', id],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        id: parseInt(id),
        name: 'Buddy',
        age: '2 years',
        category: 'Dog',
        breed: 'Golden Retriever',
        gender: 'Male',
        size: 'Large',
        weight: '65 lbs',
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        shortDescription: 'Friendly and energetic golden retriever looking for an active family.',
        longDescription: `Buddy is a wonderful 2-year-old Golden Retriever who loves to play fetch, go on long walks, and cuddle with his favorite humans. He's great with children and other dogs, making him the perfect addition to any loving family.

        Buddy is house-trained, knows basic commands like sit, stay, and come, and walks well on a leash. He's up to date on all his vaccinations and has been neutered. This sweet boy is looking for a family who can give him the love and attention he deserves.

        He would do best in a home with a yard where he can run and play, but he's also content with daily walks and indoor playtime. Buddy is very social and loves meeting new people and dogs at the park.`,
        healthStatus: 'Excellent',
        vaccinated: true,
        spayedNeutered: true,
        microchipped: true,
        adopted: false,
        owner: {
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+1 (555) 123-4567',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
        },
        dateAdded: '2024-01-15',
      };
    },
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Adopt ${pet.name}`,
        text: `Meet ${pet.name}, a ${pet.age} old ${pet.breed} looking for a loving home!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleAdopt = () => {
    if (!user) {
      toast.error('Please login to adopt a pet');
      return;
    }
    setShowAdoptionModal(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-300 dark:bg-gray-700 rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400">Error loading pet details</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/pets"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Pet Listing
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={pet.images[currentImageIndex]}
                alt={pet.name}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              
              {/* Image Navigation */}
              {pet.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === 0 ? pet.images.length - 1 : prev - 1
                    )}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === pet.images.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    →
                  </button>
                </>
              )}

              {/* Status Badge */}
              {pet.adopted && (
                <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full font-medium">
                  Adopted
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {pet.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {pet.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      index === currentImageIndex 
                        ? 'border-primary-600' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${pet.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Pet Information */}
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {pet.name}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {pet.breed} • {pet.gender} • {pet.age}
                </p>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`p-3 rounded-full transition-colors ${
                    isLiked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className={`h-6 w-6 ${isLiked ? 'fill-current' : ''}`} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-primary-500 hover:text-white transition-colors"
                >
                  <Share2 className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">{pet.age}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">{pet.location}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                About {pet.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">
                {pet.longDescription}
              </p>
            </div>

            {/* Pet Details */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Pet Details
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Size:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{pet.size}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Weight:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{pet.weight}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Health:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">{pet.healthStatus}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Vaccinated:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">
                    {pet.vaccinated ? 'Yes' : 'No'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Spayed/Neutered:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">
                    {pet.spayedNeutered ? 'Yes' : 'No'}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Microchipped:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400">
                    {pet.microchipped ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            </div>

            {/* Owner Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Contact Owner
              </h3>
              <div className="flex items-center space-x-4">
                <img
                  src={pet.owner.image}
                  alt={pet.owner.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {pet.owner.name}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-1" />
                      {pet.owner.email}
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      {pet.owner.phone}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Adoption Button */}
            {!pet.adopted && (
              <Button
                onClick={handleAdopt}
                size="lg"
                className="w-full"
              >
                <Heart className="h-5 w-5 mr-2" />
                Adopt {pet.name}
              </Button>
            )}
          </div>
        </div>

        {/* Adoption Modal */}
        <AdoptionModal
          isOpen={showAdoptionModal}
          onClose={() => setShowAdoptionModal(false)}
          pet={pet}
        />
      </div>
    </div>
  );
};

export default PetDetailsPage;