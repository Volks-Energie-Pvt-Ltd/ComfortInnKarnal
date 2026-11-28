'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ROOMS_DATA } from '../data/hotelData';

export function RoomCard({ room, detailsLabel = 'Details' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = room.images.length;

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="col-md-6">
      <div className="item">
        <div className="position-re o-hidden">
          <div className="slideshow-container">
            {room.images.map((imgSrc, idx) => (
              <div
                key={imgSrc}
                className={`${room.slideClass} fade`}
                style={{ display: idx === activeIndex ? 'block' : 'none' }}
              >
                <img
                  src={`/${imgSrc.replace(/^\//, '')}`}
                  alt="Comfort Inn Karnal"
                  style={{ width: '100%' }}
                />
              </div>
            ))}
            <a className="prev" onClick={prevSlide}>
              &#10094;
            </a>
            <a className="next" onClick={nextSlide}>
              &#10095;
            </a>
          </div>
          <div style={{ textAlign: 'center', display: 'none' }}>
            {room.images.map((_, idx) => (
              <span
                key={idx}
                className={`${room.dotClass}${idx === activeIndex ? ' active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              ></span>
            ))}
          </div>
        </div>
        <span className="category">
          <a href={room.bookHref}>Book</a>
        </span>
        <div className="con">
          <h5>
            <Link href={room.detailsHref}>{room.title}</Link>
          </h5>
          <div className="line"></div>
          <div className="row facilities">
            <div className="col col-md-7">
              <ul>
                <li>
                  <i className="flaticon-bed"></i>
                </li>
                <li>
                  <i className="flaticon-bath"></i>
                </li>
                <li>
                  <i className="flaticon-breakfast"></i>
                </li>
                <li>
                  <i className="flaticon-towel"></i>
                </li>
              </ul>
            </div>
            <div className="col col-md-5 text-end">
              <div className="permalink">
                <Link href={room.detailsHref}>
                  {detailsLabel} <i className="ti-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RoomsSection({
  subtitle = 'A Relaxing Stay in Karnal',
  title = 'Stay At Comfort Inn Karnal',
  description = null,
  detailsLabel = 'Details',
}) {
  return (
    <section className="rooms1 section-padding bg-cream" data-scroll-index="1">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-subtitle">{subtitle}</div>
            <h2>{title}</h2>
            {description && <p className="mb-30">{description}</p>}
          </div>
        </div>
        <div className="row">
          {ROOMS_DATA.map((room) => (
            <RoomCard key={room.id} room={room} detailsLabel={detailsLabel} />
          ))}
        </div>
      </div>
    </section>
  );
}
