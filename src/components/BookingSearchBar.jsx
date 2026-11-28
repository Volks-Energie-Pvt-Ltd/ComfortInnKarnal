'use client';

import { useState } from 'react';

export default function BookingSearchBar({ isOpen = false }) {
  const [fname, setFname] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [checkInType, setCheckInType] = useState('text');
  const [checkOutType, setCheckOutType] = useState('text');
  const [guests, setGuests] = useState('1');
  const [captcha, setCaptcha] = useState('');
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
    if (!captcha.trim()) {
      setErrors({ captcha: 'Please enter a captcha' });
      return;
    }
    if (captcha.trim() !== '6') {
      setErrors({ captcha: 'Please enter a correct captcha' });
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
        setCaptcha('');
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
            onSubmit={(e) => {
              e.preventDefault();
              handleValidateAndSubmit();
            }}
          >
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
                    onChange={(e) => setFname(e.target.value)}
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
                    type="text"
                    className="form-control emptycls"
                    placeholder="Phone Number"
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                    onFocus={() => setCheckInType('date')}
                    onBlur={() => {
                      if (!checkIn) setCheckInType('text');
                    }}
                    onChange={(e) => setCheckIn(e.target.value)}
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
                    onFocus={() => setCheckOutType('date')}
                    onBlur={() => {
                      if (!checkOut) setCheckOutType('text');
                    }}
                    onChange={(e) => setCheckOut(e.target.value)}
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
                    onChange={(e) => setCaptcha(e.target.value)}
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
                type="button"
                className="btn-form1-submit"
                id="submitbtn"
                onClick={handleValidateAndSubmit}
              >
                {submitting ? 'Please Wait...' : 'Book Now'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
