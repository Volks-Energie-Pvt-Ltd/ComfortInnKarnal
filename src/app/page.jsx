import HeroSlider from '../components/HeroSlider';
import AboutSection from '../components/AboutSection';
import RoomsSection from '../components/RoomsSection';
import PromoVideoSection from '../components/PromoVideoSection';
import FacilitiesSection from '../components/FacilitiesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ServicesSection from '../components/ServicesSection';
import VenuesCarouselSection from '../components/VenuesCarouselSection';
import BookingFormSection from '../components/BookingFormSection';
import { HOME_HERO_SLIDES, HOME_SERVICES_DATA } from '../data/hotelData';

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={HOME_HERO_SLIDES} />
      <AboutSection />
      <RoomsSection />
      <PromoVideoSection />
      <FacilitiesSection />
      <TestimonialsSection />
      <ServicesSection items={HOME_SERVICES_DATA} />
      <VenuesCarouselSection hidden={true} />
      <BookingFormSection showMap={true} />
    </>
  );
}
