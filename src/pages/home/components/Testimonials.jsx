import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      petName: 'Max',
      petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'Adopting Max through PawsHome was the best decision we ever made. The process was smooth, and the support team was incredibly helpful. Max has brought so much joy to our family!'
    },
    {
      id: 2,
      name: 'Michael Chen',
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      petName: 'Bella',
      petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'The team at PawsHome made sure Bella was the perfect match for our lifestyle. Their thorough screening process and ongoing support made the transition seamless. Bella is now a beloved family member!'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      location: 'Denver, CO',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      petName: 'Rocky',
      petImage: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      rating: 5,
      text: 'I was nervous about adopting my first pet, but PawsHome guided me through every step. Rocky and I are inseparable now. Thank you for helping me find my best friend!'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Happy Adoption Stories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Hear from families who found their perfect companions
          </p>
        </div>

        <div className="relative">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex justify-center mb-6">
              <Quote className="h-12 w-12 text-primary-400" />
            </div>
            
            <blockquote className="text-lg md:text-xl text-gray-700 dark:text-gray-300 text-center mb-8 leading-relaxed">
              "{current.text}"
            </blockquote>
            
            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-4">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {current.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {current.location}
                  </div>
                </div>
              </div>
              
              <div className="w-px h-12 bg-gray-300 dark:bg-gray-600" />
              
              <div className="flex items-center space-x-4">
                <img
                  src={current.petImage}
                  alt={current.petName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {current.petName}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Adopted Pet
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial 
                    ? 'bg-primary-600' 
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;