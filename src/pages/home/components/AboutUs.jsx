import { Shield, Heart, Users, Clock } from 'lucide-react';

const AboutUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Verified & Safe',
      description: 'All pets are health-checked and vaccinated before adoption'
    },
    {
      icon: Heart,
      title: 'Loving Care',
      description: 'Our pets receive 24/7 care and attention from trained professionals'
    },
    {
      icon: Users,
      title: 'Perfect Matching',
      description: 'We help match pets with families based on lifestyle and preferences'
    },
    {
      icon: Clock,
      title: 'Ongoing Support',
      description: 'Post-adoption support and guidance for a smooth transition'
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Pet care facility"
              className="rounded-2xl shadow-xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-20 rounded-2xl" />
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                About PawsHome
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                Founded in 2016, PawsHome has been dedicated to connecting loving families 
                with pets in need. We believe every animal deserves a chance at happiness, 
                and every family deserves the joy that comes with pet companionship.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Our platform makes pet adoption simple, safe, and transparent. We work 
                with verified shelters and rescue organizations to ensure all pets receive 
                proper care and find their perfect forever homes.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;