'use client';

import { useState } from 'react';
import { SITE_META } from '../data/hotelData';

export default function BookingFormSection({ showMap = false }) {
  const [fname, setFname] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [checkInType, setCheckInType] = useState('text');
  const [checkOutType, setCheckOutType] = useState('text');
  const [guests, setGuests] = useState('1');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const handleValidateAndSubmit = async () => {
    if (!fname.trim()) {
      setErrors({ fname: 'This is required' });
      return;
    }
    if (!phone.trim()) {
      setErrors({ phone: 'This is reqired' });
      return;
    }
    if (phone.trim().length !== 10) {
      setErrors({ phone: 'Please put 10  digit mobile number' });
      return;
    }
    if (!checkIn.trim()) {
      setErrors({ checkIn: 'This is required' });
      return;
    }
    if (!checkOut.trim()) {
      setErrors({ checkOut: 'This is required' });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const body = new URLSearchParams({
        fname: fname.trim(),
        phone: phone.trim(),
        guests,
        chcek_in: checkIn.trim(),
        chcek_out: checkOut.trim(),
      });
      const res = await fetch('/api/sendemail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      const data = (await res.text()).trim();
      setSubmitting(false);
      if (data === '1') {
        setFname('');
        setPhone('');
        setCheckIn('');
        setCheckOut('');
        setCheckInType('text');
        setCheckOutType('text');
        alert('Thank you! Your booking enquiry has been received.');
      } else {
        alert(data);
      }
    } catch (err) {
      setSubmitting(false);
      alert('Unable to submit right now. Please try again.');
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
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleValidateAndSubmit();
                      }}
                    >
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
                                onChange={(e) => setFname(e.target.value)}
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
                                type="text"
                                className="form-control emptycls"
                                placeholder="Phone Number"
                                id="phone_2"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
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
                            <label>Check in</label>
                            <div className="input1_inner">
                              <input
                                type={checkInType}
                                min={today}
                                className="form-control input emptycls"
                                placeholder="Check in"
                                id="chcek_in_2"
                                value={checkIn}
                                onFocus={() => setCheckInType('date')}
                                onBlur={() => {
                                  if (!checkIn) setCheckInType('text');
                                }}
                                onChange={(e) => setCheckIn(e.target.value)}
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
                                onFocus={() => setCheckOutType('date')}
                                onBlur={() => {
                                  if (!checkOut) setCheckOutType('text');
                                }}
                                onChange={(e) => setCheckOut(e.target.value)}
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

                        <div className="col-md-12">
                          <button
                            type="button"
                            className="btn-form1-submit mt-15"
                            id="submitbtn_2"
                            onClick={handleValidateAndSubmit}
                          >
                            {submitting ? 'Please Wait...' : 'Enquire Now'}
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
