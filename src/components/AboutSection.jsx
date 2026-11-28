'use client';

import { useState } from 'react';
import { SITE_META } from '../data/hotelData';

export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="about section-padding" id="stay-bottom">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
            <h1>Comfort Inn Karnal</h1>
            <h2>HOTEL IN KARNAL</h2>
            <p>
              Comfort Inn Karnal, located in the distt of Karnal, is well known for its warm
              hospitality, modern amenities and excellent services to its guests. Its location makes
              it an ultimate destination and{' '}
              <b>best hotel choice in the Karnal/Taraori/ Nilokhedi</b> belt for a relaxing and
              comfortable stay. Our hotel offers an unforgettable experience for destination
              weddings, leisure and business travellers and for the groups on tour. We are a home
              away from home. We provide a variety of well equipped rooms that are designed to
              provide a perfect balance of comfort and convenience along with all necessary modern
              amenities ensuring that they cater to all kinds of guests and travellers.
            </p>
          </div>
          <div
            className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
            data-animate-effect="fadeInUp"
          >
            <img
              src="/assets/images/banquetnewimg1.png"
              alt="Best Hotels in Karnal"
              className="mt-90 mb-30 height250 aboutimg"
            />
          </div>
          <div
            className="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box"
            data-animate-effect="fadeInUp"
          >
            <img
              src="/assets/images/hotels-in-karnal.png"
              alt="Luxury Hotels in Karnal"
              className="height250 aboutimg"
            />
          </div>

          <div className="col-md-12 mb-30 animate-box" data-animate-effect="fadeInUp">
            <span id="dots" style={{ display: expanded ? 'none' : 'inline' }}>
              ...
            </span>
            <span id="more" style={{ display: expanded ? 'inline' : 'none' }}>
              <p>
                From deluxe rooms to super deluxe rooms with balconies to suites, we offer our
                guests a luxurious and comfortable stay whether they are here for a business or on a
                leisure stay or they are in a destination wedding. Its prime location makes it a
                convenient stop for all those travellers driving through the region on the GT road
                and ensures a hassle-free experience for those who are heading to or from nearby
                cities like Delhi, Ambala, Chandigarh, and even Ludhiana or Amritsar. We are an
                ideal choice if you&apos;re on a road trip as we are situated between Delhi and
                Chandigarh which is a midway stop for travellers allowing them to relax, refresh and
                continue their journey with ease.
              </p>
              <h2>Dining Experience at Comfort Inn Karnal</h2>
              <p>
                At Comfort Inn Karnal, we make sure that the guest experience goes beyond just a
                comfortable stay and know that it&apos;s dining is an experience in itself. Our
                hotel&apos;s &quot;Namak Restaurant&quot; which is designed to offer a warm and
                welcoming ambiance to its guests provides a variety of dishes that never fail to
                satisfy your taste buds and cater to various preferences. “Namak” is a
                multi-cuisine restaurant that serves all your favourite dishes whether Indian or
                continental, there is something for everyone and we ensure that each meal is
                prepared with the finest ingredients and served with utmost care. Its taste, prime
                location and 24x7 food service make it the{' '}
                <b>best restaurant in Nilokhedi, Taraori and Karnal, on NH1 and NH44.</b> If you are
                staying with us, our in-room dining is available 24 hours during your stay. Enjoy an
                unforgettable dining experience with us and don&apos;t forget to try our signature
                dish Thai Curry along with various beverages and desserts whose taste will make you
                visit us again.
              </p>
              <h2>Meetings and Events in Karnal</h2>
              <p>
                Comfort Inn Karnal offers excellent facilities for events, conferences and weddings.
                The is duly equipped for meeting rooms with the latest gadgets, technology,
                including audio-video equipment, projector and high-speed internet access that is
                perfect for corporate events, seminars and workshops. From small team meetings to
                large corporate conferences, we offer a wide range of services to make your event
                truly special and unforgettable. For special gatherings of weddings, receptions, and
                mehendi functions, we offer a spacious banquet hall. With its beautiful and elegant
                decor along with an ability to accommodate a large number of guests, we are one of
                the best banquet halls in the district of Karnal and is an ideal venue for
                celebrating your most special moments. Take a vow at Comfort Inn Karnal and create
                long lasting memories. Apart from big occasions, we provide space for other small
                parties like birthdays, kitty parties, family gatherings etc. to enjoy and have a
                pleasant time with your loved ones.
              </p>
              <h2>Why Choose Us?</h2>
              <p>
                There are numerous reasons why Comfort Inn Karnal stands out as the{' '}
                <b>best international hotel in the district of Karnal.</b> Here&apos;s why one
                should book a stay with us:
              </p>
              <p>
                Prime Location: We are centrally located with easy access to both relaxation and
                business travellers. Being located on NH1 and NH44 makes it the best place to stay
                in Karnal.
              </p>
              <p>
                Comfortable Rooms: We offer a variety of spacious rooms with modern amenities and
                the best staff services to our guests at affordable prices.
              </p>
              <p>
                Exceptional Dining: Our in-house multi cuisine &quot;Namak Restaurant&quot; serves
                the best food 24x7 in Karnal, not only to our guests but also available for food
                delivery.
              </p>
              <p>
                Warm Hospitality: Our attentive and friendly staff is dedicated to providing
                excellent service for every guest.
              </p>
              <p>
                Events Friendly: We provide ample space for meetings and events with all facilities.
                Apart from meetings, we are the best choice to plan your wedding and create
                unforgettable moments with us.
              </p>
              <p>
                Book your stay now and experience the ultimate comfort and hospitality at{' '}
                <b>the best hotel in Karnal.</b>
              </p>
            </span>
            <button onClick={() => setExpanded((prev) => !prev)} id="myBtn" type="button">
              {expanded ? 'Read less' : 'Read more'}
            </button>
          </div>

          <div className="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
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
        </div>
      </div>
    </section>
  );
}
