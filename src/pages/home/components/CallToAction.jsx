import { Link } from 'react-router-dom';
import { Heart, Users, Home, Award } from 'lucide-react';
import Button from '../../../components/ui/Button';

const CallToAction = () => {
  const stats = [
    { icon: Heart, number: '15,000+', label: 'Pets Adopted' },
    { icon: Users, number: '12,000+', label: 'Happy Families' },
    { icon: Home, number: '500+', label: 'Shelter Partners' },
    { icon: Award, number: '8 Years', label: 'Of Service' }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Every Pet Deserves a Loving Home
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                When you adopt a pet, you're not just gaining a companion – you're saving a life. 
                Our rescued pets come with love, gratitude, and an unbreakable bond that will 
                enrich your life in ways you never imagined.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg mb-3">
                    <stat.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/pets">
                <Button size="lg" className="w-full sm:w-auto">
                  <Heart className="h-5 w-5 mr-2" />
                  Start Adopting Today
                </Button>
              </Link>
              <Link to="/donations">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Support Our Mission
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Happy family with adopted pet"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-30" />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    Success Story
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Max found his forever home!
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    Join 12,000+ Families
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Who found their perfect match
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;