import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, Calendar, User, Target, ArrowLeft, Share2, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import DonationModal from './components/DonationModal';
import DonationCard from './components/DonationCard';
import toast from 'react-hot-toast';

const DonationDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [showDonationModal, setShowDonationModal] = useState(false);

  // Mock donation data - replace with actual API call
  const { data: donation, isLoading, error } = useQuery({
    queryKey: ['donation', id],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        id: parseInt(id),
        petName: 'Buddy',
        petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        petImages: [
          'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        ],
        maxAmount: 5000,
        donatedAmount: 3200,
        shortDescription: 'Help Buddy get the medical treatment he needs.',
        longDescription: `Buddy is a 2-year-old Golden Retriever who was found injured on the street. He needs urgent medical attention including surgery for his broken leg and ongoing treatment for malnutrition.

        The veterinary costs are substantial, and we're reaching out to the community for help. Buddy is such a sweet and loving dog who deserves a chance at a healthy, happy life.

        Your donation will go directly towards:
        - Emergency surgery for his broken leg ($2,000)
        - Medication and pain management ($800)
        - Nutritional rehabilitation ($500)
        - Follow-up veterinary care ($1,200)
        - Shelter and care during recovery ($500)

        Every dollar counts and brings us closer to giving Buddy the second chance he deserves. Thank you for your kindness and support.`,
        lastDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        owner: {
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
        },
        createdAt: '2024-01-15',
        paused: false,
        donations: [
          { id: 1, donorName: 'Anonymous', amount: 100, date: '2024-01-20' },
          { id: 2, donorName: 'John Smith', amount: 250, date: '2024-01-22' },
          { id: 3, donorName: 'Anonymous', amount: 50, date: '2024-01-25' },
        ]
      };
    },
  });

  // Mock recommended donations
  const { data: recommendedDonations } = useQuery({
    queryKey: ['recommended-donations'],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      return Array.from({ length: 3 }, (_, i) => ({
        id: i + 100,
        petName: `Pet ${i + 1}`,
        petImage: `https://images.unsplash.com/photo-${1552053831 + i}-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`,
        maxAmount: Math.floor(Math.random() * 5000) + 1000,
        donatedAmount: Math.floor(Math.random() * 3000),
        description: 'Help provide medical care and support for this loving pet.',
        lastDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        owner: {
          name: 'Pet Owner',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
        },
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        paused: false,
      }));
    },
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Help ${donation.petName}`,
        text: `Please help ${donation.petName} by donating to this campaign!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleDonate = () => {
    if (!user) {
      toast.error('Please login to make a donation');
      return;
    }
    setShowDonationModal(true);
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
            <p className="text-red-600 dark:text-red-400">Error loading donation details</p>
          </div>
        </div>
      </div>
    );
  }

  const progressPercentage = Math.min((donation.donatedAmount / donation.maxAmount) * 100, 100);
  const daysLeft = Math.ceil((new Date(donation.lastDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/donations"
          className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Donation Campaigns
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={donation.petImages[currentImageIndex]}
                alt={donation.petName}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
              
              {/* Status Badge */}
              {donation.paused ? (
                <div className="absolute top-4 left-4 bg-yellow-600 text-white px-4 py-2 rounded-full font-medium">
                  Campaign Paused
                </div>
              ) : daysLeft <= 0 ? (
                <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full font-medium">
                  Campaign Ended
                </div>
              ) : daysLeft <= 7 ? (
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full font-medium">
                  Urgent - {daysLeft} days left
                </div>
              ) : null}

              {/* Image Navigation */}
              {donation.petImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === 0 ? donation.petImages.length - 1 : prev - 1
                    )}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex(prev => 
                      prev === donation.petImages.length - 1 ? 0 : prev + 1
                    )}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {donation.petImages.length > 1 && (
              <div className="flex space-x-2">
                {donation.petImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      index === currentImageIndex 
                        ? 'border-primary-600' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${donation.petName} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Donation Information */}
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Help {donation.petName}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {donation.shortDescription}
                </p>
              </div>
              
              <button
                onClick={handleShare}
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-primary-500 hover:text-white transition-colors"
              >
                <Share2 className="h-6 w-6" />
              </button>
            </div>

            {/* Progress Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    ${donation.donatedAmount.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    raised of ${donation.maxAmount.toLocaleString()} goal
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">
                    {Math.round(progressPercentage)}%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    funded
                  </div>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mb-4">
                <div
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {daysLeft > 0 ? `${daysLeft} days left` : 'Campaign ended'}
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {donation.donations.length} donors
                </div>
              </div>
            </div>

            {/* Campaign Owner */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Campaign Organizer
              </h3>
              <div className="flex items-center space-x-4">
                <img
                  src={donation.owner.image}
                  alt={donation.owner.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {donation.owner.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Campaign created on {new Date(donation.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Donation Button */}
            {!donation.paused && daysLeft > 0 && (
              <Button
                onClick={handleDonate}
                size="lg"
                className="w-full"
              >
                <Heart className="h-5 w-5 mr-2" />
                Donate Now
              </Button>
            )}
          </div>
        </div>

        {/* Campaign Story */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            {donation.petName}'s Story
          </h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed">
              {donation.longDescription}
            </p>
          </div>
        </div>

        {/* Recent Donations */}
        {donation.donations.length > 0 && (
          <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Recent Donations
            </h2>
            <div className="space-y-4">
              {donation.donations.slice(0, 5).map((donationItem) => (
                <div key={donationItem.id} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                      <Heart className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {donationItem.donorName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(donationItem.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                    ${donationItem.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Donations */}
        {recommendedDonations && recommendedDonations.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Other Campaigns You Might Like
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recommendedDonations.map((recommendedDonation) => (
                <DonationCard key={recommendedDonation.id} donation={recommendedDonation} />
              ))}
            </div>
          </div>
        )}

        {/* Donation Modal */}
        <DonationModal
          isOpen={showDonationModal}
          onClose={() => setShowDonationModal(false)}
          donation={donation}
        />
      </div>
    </div>
  );
};

export default DonationDetailsPage;