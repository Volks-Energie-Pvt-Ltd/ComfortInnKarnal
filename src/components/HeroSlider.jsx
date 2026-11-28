'use client';

import { useState, useEffect } from 'react';
import { HOME_HERO_SLIDES, SITE_META } from '../data/hotelData';
import BookingSearchBar from './BookingSearchBar';

export default function HeroSlider({ slides = HOME_HERO_SLIDES }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleToggleBooking = (e) => {
    e.preventDefault();
    setBookingOpen((prev) => !prev);
  };

  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <>
      {/* Slider */}
      <header className="header slider-fade">
        <div className="owl-carousel owl-theme owl-loaded owl-drag">
          <div className="owl-stage-outer">
            <div className="owl-stage">
              <div className="owl-item active" style={{ width: '100%' }}>
                <div
                  key={activeSlide}
                  className="text-center item bg-img"
                  data-overlay-dark={currentSlide.overlayDark || '2'}
                  style={{
                    backgroundImage: `url(/${currentSlide.image.replace(/^\//, '')})`,
                    transition: 'background-image 0.6s ease-in-out',
                  }}
                >
                  <div className="v-middle caption">
                    <div className="container">
                      {currentSlide.subtitle || currentSlide.title ? (
                        <div className="row">
                          <div className="col-md-10 offset-md-1">
                            {currentSlide.subtitle && (
                              <span className="animated fadeInUp">{currentSlide.subtitle}</span>
                            )}
                            {currentSlide.title && (
                              <h1 className="animated fadeInUp">{currentSlide.title}</h1>
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {slides.length > 1 && (
            <div className="owl-dots">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="button"
                  aria-label={`Slide ${idx + 1}`}
                  className={`owl-dot${idx === activeSlide ? ' active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                >
                  <span></span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* slider reservation */}
        <div className="reservation">
          <a href={`tel:${SITE_META.phonePrimary}`}>
            <div className="icon d-flex justify-content-center align-items-center">
              <i className="flaticon-call"></i>
            </div>
            <div className="call">
              <span>{SITE_META.phonePrimary}</span> <br />
              Reservation
            </div>
          </a>
        </div>
        <a
          href="#slide-toggle-enqiure"
          className="banner-book-now"
          id="Book-Now-Bann-btn"
          onClick={handleToggleBooking}
        >
          Book Now
        </a>
      </header>

      <BookingSearchBar isOpen={bookingOpen} />
    </>
  );
}
