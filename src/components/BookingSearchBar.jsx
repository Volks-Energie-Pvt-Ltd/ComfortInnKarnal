'use client';

import { useState } from 'react';

const HONEYPOT_STYLE = {
  position: 'absolute',
  left: '-9999px',
  width: '1px',
  height: '1px',
  opacity: 0,
  pointerEvents: 'none',
};

export default function BookingSearchBar({ isOpen = false }) {
  const [fname, setFname] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [checkInType, setCheckInType] = useState('text');
  const [checkOutType, setCheckOutType] = useState('text');
  const [guests, setGuests] = useState('1');
  const [captcha, setCaptcha] = useState('');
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

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fname = 'This is required';
    }
    if (!digitsPhone) {
      nextErrors.phone = 'This is required';
    } else if (!/^[0-9]{10}$/.test(digitsPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!checkIn.trim()) {
      nextErrors.checkIn = 'This is required';
    }
    if (!checkOut.trim()) {
      nextErrors.checkOut = 'This is required';
    } else if (checkIn.trim() && checkOut.trim() < checkIn.trim()) {
      nextErrors.checkOut = 'Check-out must be on or after check-in';
    }
    if (!captcha.trim()) {
      nextErrors.captcha = 'Please enter the captcha';
    } else if (captcha.trim() !== '6') {
      nextErrors.captcha = 'Please enter the correct answer';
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
          guests,
          checkIn: checkIn.trim(),
          checkOut: checkOut.trim(),
          website,
          source: 'Hero Booking Bar',
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setFname('');
        setPhone('');
        setCheckIn('');
        setCheckOut('');
        setCheckInType('text');
        setCheckOutType('text');
        setGuests('1');
        setCaptcha('');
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
    <div
      className="booking-wrapper"
      id="slide-toggle-enqiure"
      style={{ display: isOpen ? 'block' : 'none' }}
    >
      <div className="container">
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
              <label htmlFor="website_1">Website</label>
              <input
                type="text"
                id="website_1"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="col1 c7">
              <div className="input1_wrapper">
                <label>Your Name</label>
                <div className="input2_inner">
                  <input
                    type="text"
                    className="form-control emptycls"
                    placeholder="Your Name"
                    id="fname"
                    value={fname}
                    disabled={submitting}
                    onChange={(e) => {
                      setFname(e.target.value);
                      clearFieldError('fname');
                    }}
                  />
                  <span
                    id="fname_error"
                    style={{
                      fontSize: '13px',
                      color: 'red',
                      display: errors.fname ? 'inline' : 'none',
                      marginLeft: '15px',
                    }}
                  >
                    {errors.fname || 'This is required'}
                  </span>
                </div>
              </div>
            </div>
            <div className="col1 c8">
              <div className="input1_wrapper">
                <label>Phone Number</label>
                <div className="input2_inner">
                  <input
                    type="tel"
                    className="form-control emptycls"
                    placeholder="Phone Number"
                    id="phone"
                    value={phone}
                    disabled={submitting}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      clearFieldError('phone');
                    }}
                  />
                  <span
                    id="phone_error"
                    style={{
                      fontSize: '13px',
                      color: 'red',
                      display: errors.phone ? 'inline' : 'none',
                      marginLeft: '15px',
                    }}
                  >
                    {errors.phone || 'This is required'}
                  </span>
                </div>
              </div>
            </div>
            <div className="col1 c1">
              <div className="input1_wrapper">
                <label>Check in</label>
                <div className="input1_inner">
                  <input
                    type={checkInType}
                    min={today}
                    id="chcek_in"
                    className="form-control input emptycls"
                    placeholder="Check in"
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
                    id="chcek_in_error"
                    style={{
                      fontSize: '13px',
                      color: 'red',
                      display: errors.checkIn ? 'inline' : 'none',
                      marginLeft: '15px',
                    }}
                  >
                    {errors.checkIn || 'This is required'}
                  </span>
                </div>
              </div>
            </div>
            <div className="col1 c2">
              <div className="input1_wrapper">
                <label>Check out</label>
                <div className="input1_inner">
                  <input
                    type={checkOutType}
                    min={checkIn || today}
                    className="form-control input emptycls"
                    placeholder="Check out"
                    id="chcek_out"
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
                    id="chcek_out_error"
                    style={{
                      fontSize: '13px',
                      color: 'red',
                      display: errors.checkOut ? 'inline' : 'none',
                      marginLeft: '15px',
                    }}
                  >
                    {errors.checkOut || 'This is required'}
                  </span>
                </div>
              </div>
            </div>
            <div className="col1 c3">
              <div className="select1_wrapper">
                <label>No of Adults</label>
                <div className="select1_inner">
                  <select
                    className="select2 select form-control"
                    id="guests"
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
            <div className="col1 c4">
              <div className="input1_wrapper">
                <label>Resolve : 1 + 5 </label>
                <div className="input2_inner">
                  <input
                    type="text"
                    className="form-control emptycls"
                    placeholder="Resolve : 1 + 5  "
                    name="captchastay"
                    id="captchastay"
                    value={captcha}
                    disabled={submitting}
                    onChange={(e) => {
                      setCaptcha(e.target.value);
                      clearFieldError('captcha');
                    }}
                  />
                  <span
                    id="captchastay_error"
                    style={{
                      fontSize: '13px',
                      color: 'red',
                      display: errors.captcha ? 'inline' : 'none',
                      marginLeft: '15px',
                    }}
                  >
                    {errors.captcha}
                  </span>
                </div>
              </div>
            </div>
            <div className="col1 c6">
              <button
                type="submit"
                className="btn-form1-submit"
                id="submitbtn"
                disabled={submitting}
                style={{
                  opacity: submitting ? 0.7 : 1,
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                {submitting ? 'Sending...' : 'Book Now'}
              </button>
            </div>

            {feedback && (
              <div
                style={{
                  clear: 'both',
                  paddingTop: '10px',
                }}
              >
                <div
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  style={{
                    padding: '10px 14px',
                    fontSize: '14px',
                    borderRadius: '4px',
                    backgroundColor:
                      feedback.type === 'success' ? '#e8f5e9' : '#fdecea',
                    color: feedback.type === 'success' ? '#1b5e20' : '#b71c1c',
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
          </form>
        </div>
      </div>
    </div>
  );
}
