import HeroSlider from '../../components/HeroSlider';
import RoomsSection from '../../components/RoomsSection';
import FacilitiesSection from '../../components/FacilitiesSection';
import BookingFormSection from '../../components/BookingFormSection';

export const metadata = {
  title: 'Rooms & Suites in Karnal | 3 Star Hotels Kurukshetra Highway - Comfort Inn Karnal',
  description:
    'Looking for best 3 star hotels in Karnal Kurukshetra Highway? Comfort Inn Karnal offers Deluxe Rooms, Super-Deluxe Rooms with Balcony, Executive Rooms, and Suites.',
};

const ROOMS_HERO_SLIDES = [
  {
    image: 'assets/images/awesome4.webp',
    overlayDark: '3',
    subtitle: 'A Relaxing Stay in Karnal',
    title: 'Stay At Comfort Inn Karnal',
  },
  {
    image: 'assets/images/awesome5.webp',
    overlayDark: '3',
    subtitle: 'Comfort & Convenience',
    title: 'Rooms & Suites',
  },
];

export default function HotelRoomsPage() {
  return (
    <>
      <HeroSlider slides={ROOMS_HERO_SLIDES} />
      <RoomsSection
        description="From deluxe rooms to super deluxe rooms with balconies to suites, we offer our guests a luxurious and comfortable stay whether they are here for a business or on a leisure stay or they are in a destination wedding. We provide a variety of well equipped rooms that are designed to provide a perfect balance of comfort and convenience along with all necessary modern amenities ensuring that they cater to all kinds of guests and travellers."
        detailsLabel="Book Now"
      />
      <FacilitiesSection />
      <BookingFormSection />
    </>
  );
}
