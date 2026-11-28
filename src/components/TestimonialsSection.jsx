'use client';

import { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/hotelData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS_DATA[activeIndex] || TESTIMONIALS_DATA[0];

  return (
    <section className="testimonials" id="testimonials-bottom">
      <div
        className="background bg-img bg-fixed section-padding pb-0"
        data-background="/assets/images/Facade121.jpg"
        style={{ backgroundImage: 'url(/assets/images/Facade121.jpg)' }}
        data-overlay-dark="3"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <div className="testimonials-box">
                <div className="head-box">
                  <h6>Testimonials</h6>
                  <h4>Guest Testimonies</h4>
                  <div className="line"></div>
                </div>
                <div className="owl-carousel owl-theme owl-loaded owl-drag">
                  <div className="owl-stage-outer">
                    <div className="owl-stage">
                      <div className="owl-item active" style={{ width: '100%' }}>
                        <div className="item" key={activeIndex}>
                          <span className="quote">
                            <img src="/assets/images/quot.png" alt={current.quoteAlt} />
                          </span>
                          <p>&quot;{current.quote}&quot;</p>
                          <div className="info">
                            <div className="cont">
                              <h6>{current.name}</h6>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="owl-dots">
                    {TESTIMONIALS_DATA.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="button"
                        aria-label={`Testimonial ${idx + 1}`}
                        className={`owl-dot${idx === activeIndex ? ' active' : ''}`}
                        onClick={() => setActiveIndex(idx)}
                      >
                        <span></span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
