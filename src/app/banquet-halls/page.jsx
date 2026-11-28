import HeroSlider from '../../components/HeroSlider';
import VenuesCarouselSection from '../../components/VenuesCarouselSection';
import BookingFormSection from '../../components/BookingFormSection';

export const metadata = {
  title: 'Wedding & Banquet Halls in Karnal - Comfort Inn Karnal',
  description:
    'Host weddings, receptions, business conferences, and social events at Comfort Inn Karnal banquet halls and 40,000 Sq.ft Garden View lawn.',
};

const BANQUET_HERO_SLIDES = [
  {
    image: 'assets/images/_DSC3875_6_7.jpg',
    overlayDark: '3',
    subtitle: 'The Epitome of Royal Weddings',
    title: 'Curating Magnificent Wedding Ceremonies',
  },
  {
    image: 'assets/images/awesome3.webp',
    overlayDark: '3',
    subtitle: 'Multiple Event Venues',
    title: 'Meetings and Events in Karnal',
  },
];

export default function BanquetHallsPage() {
  return (
    <>
      <HeroSlider slides={BANQUET_HERO_SLIDES} />
      <section className="about section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
              <div className="section-subtitle">Multiple Event Venues</div>
              <h2>Meetings and Events in Karnal</h2>
              <p>
                Comfort Inn Karnal offers excellent facilities for events, conferences and weddings.
                The is duly equipped for meeting rooms with the latest gadgets, technology,
                including audio-video equipment, projector and high-speed internet access that is
                perfect for corporate events, seminars and workshops. From small team meetings to
                large corporate conferences, we offer a wide range of services to make your event
                truly special and unforgettable.
              </p>
              <p>
                For special gatherings of weddings, receptions, and mehendi functions, we offer a
                spacious banquet hall. With its beautiful and elegant decor along with an ability to
                accommodate a large number of guests, we are one of the best banquet halls in the
                district of Karnal and is an ideal venue for celebrating your most special moments.
                Take a vow at Comfort Inn Karnal and create long lasting memories. Apart from big
                occasions, we provide space for other small parties like birthdays, kitty parties,
                family gatherings etc. to enjoy and have a pleasant time with your loved ones.
              </p>
            </div>
            <div
              className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
              data-animate-effect="fadeInUp"
            >
              <img
                src="/assets/images/banquetnewimg1.png"
                alt="Banquet Halls in Karnal"
                className="mt-90 mb-30 height250 aboutimg"
              />
            </div>
            <div
              className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
              data-animate-effect="fadeInUp"
            >
              <img
                src="/assets/images/_DSC3875_6_7.jpg"
                alt="Wedding Venues in Karnal"
                className="height250 aboutimg"
              />
            </div>
          </div>
        </div>
      </section>
      <VenuesCarouselSection hidden={false} />
      <BookingFormSection />
    </>
  );
}
