import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Calendar } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { PetCardSkeleton } from '../../../components/ui/LoadingSkeleton';

const FeaturedPets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for featured pets
  useEffect(() => {
    const mockPets = [
      {
        id: 1,
        name: 'Buddy',
        age: '2 years',
        category: 'Dog',
        location: 'New York, NY',
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        description: 'Friendly and energetic golden retriever looking for an active family.'
      },
      {
        id: 2,
        name: 'Luna',
        age: '1 year',
        category: 'Cat',
        location: 'Los Angeles, CA',
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        description: 'Sweet and playful kitten who loves to cuddle and play with toys.'
      },
      {
        id: 3,
        name: 'Charlie',
        age: '3 years',
        category: 'Dog',
        location: 'Chicago, IL',
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        description: 'Gentle and well-trained dog perfect for families with children.'
      }
    ];

    setTimeout(() => {
      setPets(mockPets);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Pets
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Meet some of our amazing pets looking for homes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <PetCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Pets
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Meet some of our amazing pets who are ready to bring joy and love to their new families
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pets.map((pet) => (
            <div key={pet.id} className="card overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2">
                  <Heart className="h-5 w-5 text-gray-600 hover:text-red-500 cursor-pointer transition-colors" />
                </div>
                <div className="absolute bottom-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {pet.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {pet.name}
                </h3>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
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
                  <Button className="w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/pets">
            <Button variant="outline" size="lg">
              View All Pets
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPets;