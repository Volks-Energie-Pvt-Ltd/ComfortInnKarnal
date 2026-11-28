import HeroSlider from '../../components/HeroSlider';
import ServicesSection from '../../components/ServicesSection';
import BookingFormSection from '../../components/BookingFormSection';
import { SITE_META } from '../../data/hotelData';

export const metadata = {
  title: 'Dining Experience at Comfort Inn Karnal | Namak 24x7 Restaurant',
  description:
    'At Comfort Inn Karnal, our multi-cuisine Namak Restaurant offers 24x7 food service on NH1 and NH44 in Nilokhedi, Taraori and Karnal.',
};

const DINING_HERO_SLIDES = [
  {
    image: 'assets/images/_DSC4087_8_9.jpg',
    overlayDark: '3',
    subtitle: '24x7 Multi-Cuisine Restaurant',
    title: 'Namak Restaurant',
  },
  {
    image: 'assets/images/rant4.webp',
    overlayDark: '3',
    subtitle: 'Comfort Inn Karnal',
    title: 'Delightful Dining',
  },
];

const DINING_SERVICES = [
  {
    title: '24x7 Restaurant',
    image: 'assets/images/_DSC4087_8_9.jpg',
    imagePosition: 'left',
    descriptionPrefix: 'Enjoy a variety of culinary delights at our ',
    inlineLinkText: 'restaurant at Comfort Inn Karnal',
    inlineLinkHref: '/restaurants',
    descriptionSuffix: '.',
    ctaText: 'Enquire Now',
    ctaHref: '#contact-bottom',
  },
  {
    title: 'Delightful Dining',
    image: 'assets/images/rant4.webp',
    imagePosition: 'right',
    description:
      'Discover diverse dining at Comfort Inn Karnal. Savour global and local flavours at Namak, where our expert chefs prepare a treat for your taste buds. From multi-cuisine delicacies to an unrivalled ambience, our restaurant promises unforgettable experiences.',
    ctaText: 'Enquire Now',
    ctaHref: '#contact-bottom',
  },
];

export default function RestaurantsPage() {
  return (
    <>
      <HeroSlider slides={DINING_HERO_SLIDES} />
      <section className="about section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
              <div className="section-subtitle">Comfort Inn Karnal</div>
              <h2>Dining Experience at Comfort Inn Karnal</h2>
              <p>
                At Comfort Inn Karnal, we make sure that the guest experience goes beyond just a
                comfortable stay and know that it&apos;s dining is an experience in itself. Our
                hotel&apos;s &quot;Namak Restaurant&quot; which is designed to offer a warm and
                welcoming ambiance to its guests provides a variety of dishes that never fail to
                satisfy your taste buds and cater to various preferences.
              </p>
              <p>
                “Namak” is a multi-cuisine restaurant that serves all your favourite dishes whether
                Indian or continental, there is something for everyone and we ensure that each meal
                is prepared with the finest ingredients and served with utmost care. Its taste,
                prime location and 24x7 food service make it the{' '}
                <b>best restaurant in Nilokhedi, Taraori and Karnal, on NH1 and NH44.</b> If you are
                staying with us, our in-room dining is available 24 hours during your stay. Enjoy an
                unforgettable dining experience with us and don&apos;t forget to try our signature
                dish Thai Curry along with various beverages and desserts whose taste will make you
                visit us again.
              </p>
              <div className="reservations">
                <div className="icon">
                  <span className="flaticon-call"></span>
                </div>
                <div className="text">
                  <p>Reservation</p>{' '}
                  <a href={`tel:${SITE_META.phonePrimary}`}>{SITE_META.phonePrimary}</a>
                </div>
              </div>
            </div>
            <div
              className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
              data-animate-effect="fadeInUp"
            >
              <img
                src="/assets/images/_DSC4087_8_9.jpg"
                alt="Namak Restaurant in Karnal"
                className="mt-90 mb-30 height250 aboutimg"
              />
            </div>
            <div
              className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
              data-animate-effect="fadeInUp"
            >
              <img
                src="/assets/images/rant4.webp"
                alt="24x7 Restaurant in Karnal"
                className="height250 aboutimg"
              />
            </div>
          </div>
        </div>
      </section>
      <ServicesSection items={DINING_SERVICES} sectionClassName="services section-padding bg-cream" />
      <BookingFormSection />
    </>
  );
}
