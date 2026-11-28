import Link from 'next/link';
import { FOOTER_EXPLORE_LINKS, SITE_META } from '../data/hotelData';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <div className="footer-column footer-about">
                  <h3 className="footer-title">
                    <img
                      src="/assets/images/newlogo.webp"
                      alt="Comfort Inn Karnal"
                      className="ftr-logo"
                    />
                  </h3>
                  <h3 className="footer-title">Address</h3>
                  <p className="color-1">{SITE_META.address}</p>
                </div>
              </div>
              <div className="col-md-4">
                <div className="footer-column footer-explore clearfix">
                  <h3 className="footer-title">Explore</h3>
                  <ul className="footer-explore-list list-unstyled">
                    {FOOTER_EXPLORE_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="footer-column footer-contact">
                  <h3 className="footer-title">Contact</h3>
                  <p className="footer-contact-text">
                    <span className="flaticon-location-pin"></span>{' '}
                    <a href={SITE_META.googleMapsDirUrl} target="_blank" rel="noreferrer">
                      Comfort Inn Karnal.
                    </a>
                  </p>
                  <div className="footer-contact-info">
                    <p className="footer-contact-phone">
                      <span className="d-block" style={{ color: '#6a696a', fontSize: '20px' }}>
                        For Booking Enquiries :
                      </span>
                    </p>
                    <p className="footer-contact-phone">
                      <span
                        className="flaticon-call"
                        style={{ display: 'inline-block', marginRight: '5px' }}
                      ></span>
                      <a href={`tel:${SITE_META.phonePrimary}`}> {SITE_META.phonePrimary}</a>
                    </p>
                    <p className="footer-contact-phone">
                      <span
                        className="flaticon-call"
                        style={{ display: 'inline-block', marginRight: '5px' }}
                      ></span>
                      <a href={`tel:${SITE_META.phoneSecondary}`}> {SITE_META.phoneSecondary}</a>
                    </p>
                    <p className="footer-contact-mail">
                      <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
                    </p>
                  </div>
                  <div className="footer-about-social-list">
                    <a href={SITE_META.social.facebook} target="_blank" rel="noreferrer">
                      <i className="ti-facebook"></i>
                    </a>
                    <a href={SITE_META.social.instagram} target="_blank" rel="noreferrer">
                      <i className="ti-instagram"></i>
                    </a>
                    <a href={SITE_META.social.tripadvisor} target="_blank" rel="noreferrer">
                      <img
                        src="/assets/images/tripad.svg"
                        alt="Comfort Inn Karnal"
                        className="trip-icon"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="footer-bottom-inner">
                  <p className="footer-bottom-copy-right">
                    Copyright © 2025 Comfort Inn Karnal (a unit of Cafeena Hospitality Pvt. Ltd).
                    All Rights Reserved.{' '}
                    <a href="https://www.cinuniverse.com/">Powered by CIN Universe.</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div
        className="modal fade"
        id="myModa223l"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body" style={{ padding: '0rem' }}>
              <img src="/assets/images/Diwali_Offer.jpg" alt="Comfort Inn Karnal" />
              <div className="offer-book-now-button text-center" style={{ margin: '1rem 0' }}>
                <Link
                  href="/hotel-offers"
                  className="btn offer-book-now-btn"
                  style={{ backgroundColor: '#aa8453', color: '#fff' }}
                >
                  Check Offers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
