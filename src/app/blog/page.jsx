import HeroSlider from '../../components/HeroSlider';
import ServicesSection from '../../components/ServicesSection';

export const metadata = {
  title: 'Blogs | Comfort Inn Karnal',
  description:
    'Read about staying, dining at Namak Restaurant, and hosting destination weddings and events at Comfort Inn Karnal on NH1 and NH44.',
};

const BLOG_HERO_SLIDES = [
  {
    image: 'assets/images/awesome6.webp',
    overlayDark: '3',
    subtitle: 'Comfort Inn Karnal',
    title: 'Blogs & Stories',
  },
];

const BLOG_ITEMS = [
  {
    title: 'Best Hotel Choice in the Karnal / Taraori / Nilokhedi Belt',
    image: 'assets/images/hotels-in-karnal.png',
    imagePosition: 'left',
    description:
      'Its prime location makes it a convenient stop for all those travellers driving through the region on the GT road and ensures a hassle-free experience for those who are heading to or from nearby cities like Delhi, Ambala, Chandigarh, and even Ludhiana or Amritsar.',
    ctaText: 'Explore Rooms',
    ctaHref: '/hotel-rooms',
  },
  {
    title: 'Dining Experience at Namak Restaurant',
    image: 'assets/images/rant4.webp',
    imagePosition: 'right',
    description:
      '“Namak” is a multi-cuisine restaurant that serves all your favourite dishes whether Indian or continental, there is something for everyone and we ensure that each meal is prepared with the finest ingredients and served with utmost care. Its taste, prime location and 24x7 food service make it the best restaurant in Nilokhedi, Taraori and Karnal, on NH1 and NH44.',
    ctaText: 'Explore Dining',
    ctaHref: '/restaurants',
  },
  {
    title: 'Meetings, Weddings and Events in Karnal',
    image: 'assets/images/banquetnewimg1.png',
    imagePosition: 'left',
    description:
      'For special gatherings of weddings, receptions, and mehendi functions, we offer a spacious banquet hall. With its beautiful and elegant decor along with an ability to accommodate a large number of guests, we are one of the best banquet halls in the district of Karnal.',
    ctaText: 'Explore Venues',
    ctaHref: '/banquet-halls',
  },
];

export default function BlogPage() {
  return (
    <>
      <HeroSlider slides={BLOG_HERO_SLIDES} />
      <ServicesSection items={BLOG_ITEMS} />
    </>
  );
}
