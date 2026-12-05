'use client';

import { useState } from 'react';
import { SITE_META } from '../data/hotelData';

const HONEYPOT_STYLE = {
  position: 'absolute',
  left: '-9999px',
  width: '1px',
  height: '1px',
  opacity: 0,
  pointerEvents: 'none',
};

export default function BookingFormSection({ showMap = false }) {
  const [fname, setFname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [checkInType, setCheckInType] = useState('text');
  const [checkOutType, setCheckOutType] = useState('text');
  const [guests, setGuests] = useState('1');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleValidateAndSubmit = async () => {
    if (submitting) return;

    const nextErrors = {};
    const trimmedName = fname.trim();
    const digitsPhone = phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
    const trimmedEmail = email.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fname = 'Please enter your name';
    }
    if (!digitsPhone) {
      nextErrors.phone = 'This is required';
    } else if (!/^[0-9]{10}$/.test(digitsPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (!checkIn.trim()) {
      nextErrors.checkIn = 'This is required';
    }
    if (!checkOut.trim()) {
      nextErrors.checkOut = 'This is required';
    } else if (checkIn.trim() && checkOut.trim() < checkIn.trim()) {
      nextErrors.checkOut = 'Check-out must be on or after check-in';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFeedback(null);
      return;
    }

    setErrors({});
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          phone: digitsPhone,
          email: trimmedEmail,
          guests,
          checkIn: checkIn.trim(),
          checkOut: checkOut.trim(),
          website,
          source: 'Hotel Booking Form',
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setFname('');
        setPhone('');
        setEmail('');
        setCheckIn('');
        setCheckOut('');
        setCheckInType('text');
        setCheckOutType('text');
        setGuests('1');
        setWebsite('');
        setFeedback({
          type: 'success',
          message:
            data.message || 'Thank you! Your booking enquiry has been received.',
        });
      } else {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors);
        }
        setFeedback({
          type: 'error',
          message:
            data?.message || 'Unable to submit right now. Please try again.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Unable to submit right now. Please check your connection or call us directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="testimonials" id="contact-bottom">
        <div
          className="background bg-img bg-fixed section-padding pb-0"
          data-background="/assets/images/video-bg.jpg"
          style={{ backgroundImage: 'url(/assets/images/video-bg.jpg)' }}
          data-overlay-dark="2"
        >
          <div className="container">
            <div className="row">
              {/* Reservation */}
              <div className="col-md-5 mb-30 mt-30">
                <h5>Always wanted a Dream Wedding?</h5>
                <p className="color-1">Let’s make your dreams come true</p>
                <div className="reservations mb-30">
                  <div className="icon color-1">
                    <span className="flaticon-call"></span>
                  </div>
                  <div className="text">
                    <p className="color-1">Get a free Quote</p>
                    <a className="color-1" href={`tel:${SITE_META.phonePrimary}`}>
                      {SITE_META.phonePrimary}
                    </a>
                  </div>
                </div>
                <p>
                  <i className="ti-check"></i>
                  <small>Call us, it&apos;s toll-free.</small>
                </p>
              </div>
              {/* Booking Form */}
              <div className="col-md-5 offset-md-2">
                <div className="booking-box">
                  <div className="head-box">
                    <h6>Rooms &amp; Suites</h6>
                    <h4>Hotel Booking Form</h4>
                  </div>
                  <div className="booking-inner clearfix">
                    <form
                      action="#"
                      className="form1 clearfix"
                      noValidate
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleValidateAndSubmit();
                      }}
                    >
                      {/* Honeypot field for spam bots */}
                      <div style={HONEYPOT_STYLE} aria-hidden="true">
                        <label htmlFor="website_2">Website</label>
                        <input
                          type="text"
                          id="website_2"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </div>

                      <div className="row">
                        <div className="col-md-12">
                          <div className="input1_wrapper">
                            <label>Name</label>
                            <div className="input1_inner">
                              <input
                                type="text"
                                className="form-control emptycls"
                                placeholder="Your Name"
                                id="fname_2"
                                value={fname}
                                disabled={submitting}
                                onChange={(e) => {
                                  setFname(e.target.value);
                                  clearFieldError('fname');
                                }}
                              />
                              <span
                                id="fname_2_error"
                                style={{
                                  fontSize: '13px',
                                  color: 'red',
                                  display: errors.fname ? 'inline' : 'none',
                                  marginLeft: '7px',
                                }}
                              >
                                {errors.fname || 'This is required'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="col-md-12">
                          <div className="input1_wrapper">
                            <label>Phone Number</label>
                            <div className="input1_inner">
                              <input
                                type="tel"
                                className="form-control emptycls"
                                placeholder="Phone Number (10 digits)"
                                id="phone_2"
                                value={phone}
                                disabled={submitting}
                                onChange={(e) => {
                                  setPhone(e.target.value);
                                  clearFieldError('phone');
                                }}
                              />
                              <span
                                id="phone_2_error"
                                style={{
                                  fontSize: '13px',
                                  color: 'red',
                                  display: errors.phone ? 'inline' : 'none',
                                  marginLeft: '7px',
                                }}
                              >
                                {errors.phone || 'This is required'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="col-md-12">
                          <div className="input1_wrapper">
                            <label>Email (Optional)</label>
                            <div className="input1_inner">
                              <input
                                type="email"
                                className="form-control emptycls"
                                placeholder="Email Address (Optional)"
                                id="email_2"
                                value={email}
                                disabled={submitting}
                                onChange={(e) => {
                                  setEmail(e.target.value);
                                  clearFieldError('email');
                                }}
                              />
                              <span
                                id="email_2_error"
                                style={{
                                  fontSize: '13px',
                                  color: 'red',
                                  display: errors.email ? 'inline' : 'none',
                                  marginLeft: '7px',
                                }}
                              >
                                {errors.email || ''}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="col-md-12">
                          <div className="input1_wrapper">
                            <label>Check in</label>
                            <div className="input1_inner">
                              <input
                                type={checkInType}
                                min={today}
                                className="form-control input emptycls"
                                placeholder="Check in"
                                id="chcek_in_2"
                                value={checkIn}
                                disabled={submitting}
                                onFocus={() => setCheckInType('date')}
                                onBlur={() => {
                                  if (!checkIn) setCheckInType('text');
                                }}
                                onChange={(e) => {
                                  setCheckIn(e.target.value);
                                  clearFieldError('checkIn');
                                }}
                              />
                              <span
                                id="chcek_in_2_error"
                                style={{
                                  fontSize: '13px',
                                  color: 'red',
                                  display: errors.checkIn ? 'inline' : 'none',
                                  marginLeft: '7px',
                                }}
                              >
                                {errors.checkIn || 'This is required'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="input1_wrapper">
                            <label>Check out</label>
                            <div className="input1_inner">
                              <input
                                type={checkOutType}
                                min={checkIn || today}
                                className="form-control input emptycls"
                                id="chcek_out_2"
                                placeholder="Check out"
                                value={checkOut}
                                disabled={submitting}
                                onFocus={() => setCheckOutType('date')}
                                onBlur={() => {
                                  if (!checkOut) setCheckOutType('text');
                                }}
                                onChange={(e) => {
                                  setCheckOut(e.target.value);
                                  clearFieldError('checkOut');
                                }}
                              />
                              <span
                                id="chcek_out_2_error"
                                style={{
                                  fontSize: '13px',
                                  color: 'red',
                                  display: errors.checkOut ? 'inline' : 'none',
                                  marginLeft: '7px',
                                }}
                              >
                                {errors.checkOut || 'This is required'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="select1_wrapper">
                            <label>Adults</label>
                            <div className="select1_inner">
                              <select
                                className="select2 select form-control"
                                id="guests_2"
                                style={{ width: '100%' }}
                                value={guests}
                                disabled={submitting}
                                onChange={(e) => setGuests(e.target.value)}
                              >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                  <option key={n} value={String(n)}>
                                    {n} {n === 1 ? 'Adult' : 'Adults'}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>

                        {feedback && (
                          <div className="col-md-12 mt-15">
                            <div
                              role={feedback.type === 'error' ? 'alert' : 'status'}
                              style={{
                                padding: '10px 12px',
                                fontSize: '14px',
                                borderRadius: '4px',
                                backgroundColor:
                                  feedback.type === 'success' ? '#e8f5e9' : '#fdecea',
                                color:
                                  feedback.type === 'success' ? '#1b5e20' : '#b71c1c',
                                border:
                                  feedback.type === 'success'
                                    ? '1px solid #a5d6a7'
                                    : '1px solid #f5c6cb',
                              }}
                            >
                              {feedback.message}
                            </div>
                          </div>
                        )}

                        <div className="col-md-12">
                          <button
                            type="submit"
                            className="btn-form1-submit mt-15"
                            id="submitbtn_2"
                            disabled={submitting}
                            style={{
                              opacity: submitting ? 0.7 : 1,
                              cursor: submitting ? 'not-allowed' : 'pointer',
                            }}
                          >
                            {submitting ? 'Sending Enquiry...' : 'Enquire Now'}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showMap && (
        <iframe
          src={SITE_META.googleMapsEmbedUrl}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      )}
    </>
  );
}
