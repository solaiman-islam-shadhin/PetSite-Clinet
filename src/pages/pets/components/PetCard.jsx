import { Link } from 'react-router-dom';
import { Heart, MapPin, Calendar, Eye } from 'lucide-react';
import { useState } from 'react';
import Button from '../../../components/ui/Button';

const PetCard = ({ pet }) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-64 object-cover"
        />
        
        {/* Like Button */}
        <button
          onClick={handleLike}
          className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-200 ${
            isLiked 
              ? 'bg-red-500 text-white' 
              : 'bg-white bg-opacity-90 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Category Badge */}
        <div className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {pet.category}
        </div>

        {/* Adoption Status */}
        {pet.adopted && (
          <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Adopted
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {pet.name}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {pet.age}
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            {pet.location}
          </div>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {pet.description}
        </p>
        
        <Link to={`/pets/${pet.id}`}>
          <Button className="w-full group">
            <Eye className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PetCard;