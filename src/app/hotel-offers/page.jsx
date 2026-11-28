import HeroSlider from '../../components/HeroSlider';
import ServicesSection from '../../components/ServicesSection';
import BookingFormSection from '../../components/BookingFormSection';

export const metadata = {
  title: 'Hotel Offers in Karnal | Comfort Inn Karnal',
  description:
    'Explore special offers on rooms, dining at Namak Restaurant, and wedding or event bookings at Comfort Inn Karnal.',
};

const OFFERS_HERO_SLIDES = [
  {
    image: 'assets/images/awesome5.webp',
    overlayDark: '3',
    subtitle: 'A Relaxing Stay in Karnal',
    title: 'Special Offers at Comfort Inn Karnal',
  },
];

const OFFERS_ITEMS = [
  {
    eyebrow: 'Comfort Inn Karnal',
    title: 'Special Stay & Dining Offer',
    image: 'assets/images/Diwali_Offer.jpg',
    imagePosition: 'left',
    description:
      'Book your stay now and experience the ultimate comfort and hospitality at the best hotel in Karnal. We offer a variety of spacious rooms with modern amenities and the best staff services to our guests at affordable prices.',
    ctaText: 'Book Now',
    ctaHref: '#contact-bottom',
  },
];

export default function HotelOffersPage() {
  return (
    <>
      <HeroSlider slides={OFFERS_HERO_SLIDES} />
      <ServicesSection items={OFFERS_ITEMS} />
      <BookingFormSection />
    </>
  );
}
