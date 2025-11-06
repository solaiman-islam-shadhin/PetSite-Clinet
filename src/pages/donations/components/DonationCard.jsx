import { Link } from 'react-router-dom';
import { Calendar, User, Heart, Target } from 'lucide-react';
import Button from '../../../components/ui/Button';

const DonationCard = ({ donation }) => {
  const progressPercentage = Math.min((donation.donatedAmount / donation.maxAmount) * 100, 100);
  const daysLeft = Math.ceil((new Date(donation.lastDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={donation.petImage}
          alt={donation.petName}
          className="w-full h-64 object-cover"
        />
        
        {/* Status Badge */}
        {donation.paused ? (
          <div className="absolute top-4 left-4 bg-yellow-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Paused
          </div>
        ) : daysLeft <= 0 ? (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Expired
          </div>
        ) : daysLeft <= 7 ? (
          <div className="absolute top-4 left-4 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Urgent
          </div>
        ) : null}

        {/* Progress Badge */}
        <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm font-medium">
          {Math.round(progressPercentage)}%
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          Help {donation.petName}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {donation.description}
        </p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Raised: ${donation.donatedAmount.toLocaleString()}</span>
            <span>Goal: ${donation.maxAmount.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Campaign Info */}
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}
          </div>
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            {donation.owner.name}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Link to={`/donations/${donation.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          {!donation.paused && daysLeft > 0 && (
            <Link to={`/donations/${donation.id}`} className="flex-1">
              <Button className="w-full">
                <Heart className="h-4 w-4 mr-2" />
                Donate
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonationCard;