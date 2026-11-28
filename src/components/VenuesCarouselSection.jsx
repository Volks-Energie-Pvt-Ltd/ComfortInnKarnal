'use client';

import { useState } from 'react';
import { WEDDING_VENUES_DATA } from '../data/hotelData';

export default function VenuesCarouselSection({ hidden = false }) {
  const [startIndex, setStartIndex] = useState(0);
  const total = WEDDING_VENUES_DATA.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleVenues = [0, 1, 2].map((offset) => WEDDING_VENUES_DATA[(startIndex + offset) % total]);

  return (
    <section
      className="news section-padding bg-blck"
      style={hidden ? { display: 'none' } : undefined}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-subtitle">
              <span>The Epitome of Royal Weddings</span>
            </div>
            <div className="section-title">
              <span>Curating Magnificent Wedding Ceremonies</span>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="owl-carousel owl-theme owl-loaded owl-drag">
              <div className="owl-stage-outer">
                <div className="row">
                  {visibleVenues.map((venue, idx) => (
                    <div className="col-md-4" key={`${venue.name}-${idx}`}>
                      <div className="item">
                        <div className="position-re o-hidden">
                          <img src={`/${venue.image.replace(/^\//, '')}`} alt="Comfort Inn Karnal" />
                        </div>
                        <div className="con">
                          <span className="category">
                            <a href="#contact-bottom">{venue.name}</a>
                          </span>
                          <p>{venue.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="owl-nav">
                <button type="button" role="presentation" className="owl-prev" onClick={handlePrev}>
                  <span className="lnr ti-angle-left"></span>
                </button>
                <button type="button" role="presentation" className="owl-next" onClick={handleNext}>
                  <span className="lnr ti-angle-right"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
