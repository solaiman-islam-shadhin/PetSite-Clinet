import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const PetCategories = () => {
  const categories = [
    {
      name: 'Dogs',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '2,450+ pets',
      description: 'Loyal companions ready for adventure'
    },
    {
      name: 'Cats',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '1,890+ pets',
      description: 'Independent friends with big personalities'
    },
    {
      name: 'Rabbits',
      image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '340+ pets',
      description: 'Gentle and playful hoppers'
    },
    {
      name: 'Birds',
      image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '180+ pets',
      description: 'Colorful companions with beautiful songs'
    },
    {
      name: 'Fish',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '520+ pets',
      description: 'Peaceful aquatic friends'
    },
    {
      name: 'Others',
      image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      count: '290+ pets',
      description: 'Unique pets looking for special homes'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Find Your Perfect Pet
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse through different categories of loving pets waiting for their forever homes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/pets?category=${category.name.toLowerCase()}`}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-w-16 aspect-h-12 relative">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold">{category.name}</h3>
                  <Heart className="h-6 w-6 text-primary-400" />
                </div>
                <p className="text-sm text-gray-200 mb-1">{category.count}</p>
                <p className="text-sm text-gray-300">{category.description}</p>
              </div>
              
              <div className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Heart className="h-5 w-5 text-white" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetCategories;