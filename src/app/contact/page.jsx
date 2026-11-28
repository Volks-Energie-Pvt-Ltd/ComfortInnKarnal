import HeroSlider from '../../components/HeroSlider';
import BookingFormSection from '../../components/BookingFormSection';
import { SITE_META } from '../../data/hotelData';

export const metadata = {
  title: 'Contact Us | Comfort Inn Karnal',
  description:
    'Contact Comfort Inn Karnal at Ras Basera, Sector 16, Taraori, Haryana 132116. Call +91 9138636361 or +91 9999941579 for bookings and enquiries.',
};

const CONTACT_HERO_SLIDES = [
  {
    image: 'assets/images/Facade121.jpg',
    overlayDark: '3',
    subtitle: 'Get In Touch',
    title: 'Contact Comfort Inn Karnal',
  },
];

export default function ContactPage() {
  return (
    <>
      <HeroSlider slides={CONTACT_HERO_SLIDES} />
      <section className="facilties section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-subtitle">Comfort Inn Karnal</div>
              <h2>Contact Information</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4">
              <div className="single-facility animate-box" data-animate-effect="fadeInUp">
                <span className="flaticon-location-pin"></span>
                <h5>Address</h5>
                <p>{SITE_META.address}</p>
                <div className="facility-shape">
                  <span className="flaticon-location-pin"></span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="single-facility animate-box" data-animate-effect="fadeInUp">
                <span className="flaticon-call"></span>
                <h5>Reservation</h5>
                <p>
                  <a href={`tel:${SITE_META.phonePrimary}`}>{SITE_META.phonePrimary}</a>
                  <br />
                  <a href={`tel:${SITE_META.phoneSecondary}`}>{SITE_META.phoneSecondary}</a>
                </p>
                <div className="facility-shape">
                  <span className="flaticon-call"></span>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="single-facility animate-box" data-animate-effect="fadeInUp">
                <span className="flaticon-envelope"></span>
                <h5>Email Info</h5>
                <p>
                  <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
                </p>
                <div className="facility-shape">
                  <span className="flaticon-envelope"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BookingFormSection showMap={true} />
    </>
  );
}
