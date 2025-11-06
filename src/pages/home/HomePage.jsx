import HeroBanner from './components/HeroBanner';
import PetCategories from './components/PetCategories';
import CallToAction from './components/CallToAction';
import AboutUs from './components/AboutUs';
import FeaturedPets from './components/FeaturedPets';
import Testimonials from './components/Testimonials';

const HomePage = () => {
  return (
    <div className="space-y-16">
      <HeroBanner />
      <PetCategories />
      <FeaturedPets />
      <CallToAction />
      <AboutUs />
      <Testimonials />
    </div>
  );
};

export default HomePage;