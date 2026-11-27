<?php
$pageTitle = 'Hotels in Karnal | 3 Star Hotels Kurukshetra Highway - Comfort Inn Karnal';
$pageDescription = 'Looking for best 3 star hotels in Karnal Kurukshetra Highway? Comfort Inn Karnal is best places to stay with modern amenities. Book Now';
include __DIR__ . '/includes/header.php';
?>
    <!-- Slider -->
    <header class="header slider-fade">
        <div class="owl-carousel owl-theme">
            <div class="text-center item bg-img" data-overlay-dark="2" data-background="assets/images/awesome4.webp">
                <div class="v-middle caption">
                    <div class="container">
                    </div>
                </div>
            </div>
            <div class="text-center item bg-img" data-overlay-dark="2" data-background="assets/images/awesome5.webp">
                <div class="v-middle caption">
                    <div class="container">
                    </div>
                </div>
            </div>
            <div class="text-center item bg-img" data-overlay-dark="3" data-background="assets/images/awesome6.webp">
                <div class="v-middle caption">
                    <div class="container">
                    </div>
                </div>
            </div>
        </div>
        <!-- slider reservation -->
        <div class="reservation">
            <a href="tel:+91 9138636361">
                <div class="icon d-flex justify-content-center align-items-center">
                    <i class="flaticon-call"></i>
                </div>
                <div class="call"><span>+91 9138636361</span> <br>Reservation</div>
            </a>
        </div>
        <a href="javascript:void(0);" class="banner-book-now" id="Book-Now-Bann-btn">Book Now</a>
    </header>
    <!-- Booking Search -->
    <div class="booking-wrapper" id="slide-toggle-enqiure" style="display: none;">
        <div class="container">
            <div class="booking-inner clearfix">
                <form action="index.php" class="form1 clearfix">
                    <div class="col1 c7">
                        <div class="input1_wrapper">
                            <label>Your Name</label>
                            <div class="input2_inner">
                                <input type="text" class="form-control emptycls" placeholder="Your Name" id="fname">
                                <span id="fname_error" style="font-size: 13px;color: red;display: none; margin-left: 15px;">This is required</span>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c8">
                        <div class="input1_wrapper">
                            <label>Phone Number</label>
                            <div class="input2_inner"> 
                                <input type="text" class="form-control emptycls" placeholder="Phone Number" id="phone">
                                <span id="phone_error" style="font-size: 13px;color: red;display: none; margin-left: 15px;">This is required</span>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c1">
                        <div class="input1_wrapper">
                            <label>Check in</label>
                            <div class="input1_inner">
                                <input type="text" id="chcek_in" class="form-control input emptycls" placeholder="Check in">
                                <span id="chcek_in_error" style="font-size: 13px;color: red;display: none; margin-left: 15px;">This is required</span>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c2">
                        <div class="input1_wrapper">
                            <label>Check out</label>
                            <div class="input1_inner">
                                <input type="text" class="form-control input emptycls" placeholder="Check out" id="chcek_out">
                                <span id="chcek_out_error" style="font-size: 13px;color: red;display: none; margin-left: 15px;">This is required</span>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c3">
                        <div class="select1_wrapper">
                            <label>No of Adults</label>
                            <div class="select1_inner">
                                <select class="select2 select" id="guests" style="width: 100%">
                                    <option value="1">1 Adult</option>
                                    <option value="2">2 Adults</option>
                                    <option value="3">3 Adults</option>
                                    <option value="4">4 Adults</option>
                                    <option value="5">5 Adults</option>
                                    <option value="6">6 Adults</option>
                                    <option value="7">7 Adults</option>
                                    <option value="8">8 Adults</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c4">
                        <div class="input1_wrapper">
                            <label>Resolve : 1 + 5 </label>
                            <div class="input2_inner">
                                <input type="text" class="form-control emptycls" placeholder="Resolve : 1 + 5  " name="captchastay" id="captchastay">
                                <input type="hidden" class="form-control" id="captcha_answerstay" name="captcha_answerstay" value="6">
                                <span id="captchastay_error" style="font-size: 13px;color: red;display: none; margin-left: 15px;"></span>
                            </div>
                        </div>
                    </div>
                    <div class="col1 c6">
                        <button type="button" class="btn-form1-submit" id="submitbtn" onclick="validateData()">Book Now</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- About -->
    <section class="about section-padding" id="stay-bottom">
        <div class="container">
            <div class="row">
                <div class="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
                    <h1>Comfort Inn Karnal</h1>
                    <h2>HOTEL IN KARNAL</h2>
                    <p>Comfort Inn Karnal, located in the distt of Karnal, is well known for its warm hospitality, modern amenities and excellent services to its guests. Its location makes it an ultimate destination and <b>best hotel choice in the Karnal/Taraori/ Nilokhedi</b> belt for a relaxing and comfortable stay. Our hotel offers an unforgettable experience for destination weddings, leisure and business travellers and for the groups on tour. We are a home away from home. We provide a variety of well equipped rooms that are designed to provide a perfect balance of comfort and convenience along with all necessary modern amenities ensuring that they cater to all kinds of guests and travellers.</p>
                </div>
                <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box" data-animate-effect="fadeInUp">
                    <img src="assets/images/banquetnewimg1.png" alt="Best Hotels in Karnal" class="mt-90 mb-30 height250 aboutimg">
                </div>
                <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12 animate-box" data-animate-effect="fadeInUp">
                    <img src="assets/images/hotels-in-karnal.png" alt="Luxury Hotels in Karnal" class="height250 aboutimg">
                </div>

                <div class="col-md-12 mb-30 animate-box" data-animate-effect="fadeInUp">
                    <span id="dots">...</span><span id="more">
                        <p>From deluxe rooms to super deluxe rooms with balconies to suites, we offer our guests a luxurious and comfortable stay whether they are here for a business or on a leisure stay or they are in a destination wedding. Its prime location makes it a convenient stop for all those travellers driving through the region on the GT road and ensures a hassle-free experience for those who are heading to or from nearby cities like Delhi, Ambala, Chandigarh, and even Ludhiana or Amritsar. We are an ideal choice if you're on a road trip as we are situated between Delhi and Chandigarh which is a midway stop for travellers allowing them to relax, refresh and continue their journey with ease.</p>
                        <h2>Dining Experience at Comfort Inn Karnal</h2>
                        <p>At Comfort Inn Karnal, we make sure that the guest experience goes beyond just a comfortable stay and know that it's dining is an experience in itself. Our hotel's "Namak Restaurant" which is designed to offer a warm and welcoming ambiance to its guests provides a variety of dishes that never fail to satisfy your taste buds and cater to various preferences. “Namak” is a multi-cuisine restaurant that serves all your favourite dishes whether Indian or continental, there is something for everyone and we ensure that each meal is prepared with the finest ingredients and served with utmost care. Its taste, prime location and 24x7 food service make it the <b>best restaurant in Nilokhedi, Taraori and Karnal, on NH1 and NH44.</b> If you are staying with us, our in-room dining is available 24 hours during your stay.  Enjoy an unforgettable dining experience with us and don't forget to try our signature dish Thai Curry along with various beverages and desserts whose taste will make you visit us again.</p>
                        <h2>Meetings and Events in Karnal</h2>
                        <p>Comfort Inn Karnal offers excellent facilities for events, conferences and weddings. The is duly equipped for meeting rooms with the latest gadgets, technology, including audio-video equipment, projector and high-speed internet access that is perfect for corporate events, seminars and workshops. From small team meetings to large corporate conferences, we offer a wide range of services to make your event truly special and unforgettable.

                        For special gatherings of weddings, receptions, and mehendi functions, we offer a spacious banquet hall. With its beautiful and elegant decor along with an ability to accommodate a large number of guests, we are one of the best banquet halls in the district of Karnal and is an ideal venue for celebrating your most special moments. Take a vow at Comfort Inn Karnal and create long lasting memories. Apart from big occasions, we provide space for other small parties like birthdays, kitty parties, family gatherings etc. to enjoy and have a pleasant time with your loved ones.
                        </p>
                        <h2>Why Choose Us?</h2>
                        <p>There are numerous reasons why Comfort Inn Karnal stands out as the <b>best international hotel in the district of Karnal.</b> Here's why one should book a stay with us:</p>
                        <p>Prime Location: We are centrally located with easy access to both relaxation and business travellers. Being located on NH1 and NH44 makes it the best place to stay in Karnal.
                        </p>
                        <p>Comfortable Rooms: We offer a variety of spacious rooms with modern amenities and the best staff services to our guests at affordable prices.
                        </p>
                        <p>Exceptional Dining: Our in-house multi cuisine "Namak Restaurant" serves the best food 24x7 in Karnal, not only to our guests but also available for food delivery.</p>
                        <p>Warm Hospitality: Our attentive and friendly staff is dedicated to providing excellent service for every guest.
                        </p>
                        <p>Events Friendly: We provide ample space for meetings and events with all facilities. Apart from meetings, we are the best choice to plan your wedding and create unforgettable moments with us.
                        </p>
                        <p>Book your stay now and experience the ultimate comfort and hospitality at <b>the best hotel in Karnal.</b></p>
                    </span>
                    <button onclick="myFunction()" id="myBtn">Read more</button>
                </div>

                <div class="col-md-6 mb-30 animate-box" data-animate-effect="fadeInUp">
                    <div class="reservations">
                        <div class="icon"><span class="flaticon-call"></span></div>
                        <div class="text">
                            <p>Reservation</p> <a href="tel:+91 9138636361">+91 9138636361</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Rooms -->
    <section class="rooms1 section-padding bg-cream" data-scroll-index="1">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="section-subtitle">A Relaxing Stay in Karnal</div>
                    <h2>Stay At Comfort Inn Karnal</h2>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6">
                    <div class="item">
                        <div class="position-re o-hidden"> 
                            <div class="slideshow-container">
                                <div class="mySlides1 fade" style="display: block;">
                                    <img src="assets/images/rooms-in-karnal.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides1 fade" style="display: none;">
                                    <img src="assets/images/dr1.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides1 fade" style="display: none;">
                                    <img src="assets/images/dr2.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides1 fade" style="display: none;">
                                    <img src="assets/images/dr3.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <a class="prev" onclick="plusSlides1(-1)">&#10094;</a>
                                <a class="next" onclick="plusSlides1(1)">&#10095;</a>
                            </div>
                            <div style="text-align:center;display: none;">
                                <span class="dot1 active" onclick="currentSlide1(1)"></span> 
                                <span class="dot1" onclick="currentSlide1(2)"></span> 
                                <span class="dot1" onclick="currentSlide1(3)"></span> 
                                <span class="dot1" onclick="currentSlide1(4)"></span> 
                            </div>
                        </div>
                        <span class="category"><a href="https://bookmystay.io/rooms/9082/2026-11-27/2026-11-28/2/0?utm_source=brandWebsite">Book</a></span>
                        <div class="con">
                            <h5><a href="index.php#">Deluxe Room</a></h5>
                            <div class="line"></div>
                            <div class="row facilities">
                                <div class="col col-md-7">
                                    <ul>
                                        <li><i class="flaticon-bed"></i></li>
                                        <li><i class="flaticon-bath"></i></li>
                                        <li><i class="flaticon-breakfast"></i></li>
                                        <li><i class="flaticon-towel"></i></li>
                                    </ul>
                                </div>
                                <div class="col col-md-5 text-end">
                                    <div class="permalink"><a href="https://www.comfortinnkarnal.com/rooms.php">Details <i class="ti-arrow-right"></i></a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="item">
                        <div class="position-re o-hidden"> 
                            <div class="slideshow-container">
                                <div class="mySlides2 fade" style="display: block;">
                                    <img src="assets/images/room2.webp" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides2 fade" style="display: none;">
                                    <img src="assets/images/sdr1.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides2 fade" style="display: none;">
                                    <img src="assets/images/sdr2.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides2 fade" style="display: none;">
                                    <img src="assets/images/sdr3.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <a class="prev" onclick="plusSlides2(-1)">&#10094;</a>
                                <a class="next" onclick="plusSlides2(1)">&#10095;</a>
                            </div>
                            <div style="text-align:center;display: none;">
                                <span class="dot2 active" onclick="currentSlide2(1)"></span> 
                                <span class="dot2" onclick="currentSlide2(2)"></span> 
                                <span class="dot2" onclick="currentSlide2(3)"></span> 
                                <span class="dot2" onclick="currentSlide2(4)"></span> 
                            </div>
                        </div>
                        <span class="category"><a href="https://bookmystay.io/rooms/9082/2026-11-27/2026-11-28/2/0?utm_source=brandWebsite">Book</a></span>
                        <div class="con">
                            <h5><a href="index.php#">Super-Deluxe With Balcony</a></h5>
                            <div class="line"></div>
                            <div class="row facilities">
                                <div class="col col-md-7">
                                    <ul>
                                        <li><i class="flaticon-bed"></i></li>
                                        <li><i class="flaticon-bath"></i></li>
                                        <li><i class="flaticon-breakfast"></i></li>
                                        <li><i class="flaticon-towel"></i></li>
                                    </ul>
                                </div>
                                <div class="col col-md-5 text-end">
                                    <div class="permalink"><a href="https://www.comfortinnkarnal.com/rooms.php">Details <i class="ti-arrow-right"></i></a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="item">
                        <div class="position-re o-hidden"> 
                            <div class="slideshow-container">
                                <div class="mySlides3 fade" style="display: block;">
                                    <img src="assets/images/executive-room-h.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides3 fade" style="display: none;">
                                    <img src="assets/images/er1.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides3 fade" style="display: none;">
                                    <img src="assets/images/er2.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <a class="prev" onclick="plusSlides3(-1)">&#10094;</a>
                                <a class="next" onclick="plusSlides3(1)">&#10095;</a>
                            </div>
                            <div style="text-align:center;display: none;">
                                <span class="dot3 active" onclick="currentSlide3(1)"></span> 
                                <span class="dot3" onclick="currentSlide3(2)"></span> 
                                <span class="dot3" onclick="currentSlide3(3)"></span> 
                            </div>
                        </div>
                        <span class="category"><a href="https://bookmystay.io/rooms/9082/2026-11-27/2026-11-28/2/0?utm_source=brandWebsite">Book</a></span>
                        <div class="con">
                            <h5><a href="index.php#">Executive Room</a></h5>
                            <div class="line"></div>
                            <div class="row facilities">
                                <div class="col col-md-7">
                                    <ul>
                                        <li><i class="flaticon-bed"></i></li>
                                        <li><i class="flaticon-bath"></i></li>
                                        <li><i class="flaticon-breakfast"></i></li>
                                        <li><i class="flaticon-towel"></i></li>
                                    </ul>
                                </div>
                                <div class="col col-md-5 text-end">
                                    <div class="permalink"><a href="https://www.comfortinnkarnal.com/rooms.php">Details <i class="ti-arrow-right"></i></a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="item">
                        <div class="position-re o-hidden"> 
                            <div class="slideshow-container">
                                <div class="mySlides4 fade" style="display: block;">
                                    <img src="assets/images/room3.webp" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides4 fade" style="display: none;">
                                    <img src="assets/images/sr1.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides4 fade" style="display: none;">
                                    <img src="assets/images/sr2.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides4 fade" style="display: none;">
                                    <img src="assets/images/sr3.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <div class="mySlides4 fade" style="display: none;">
                                    <img src="assets/images/sr4.jpg" alt="Comfort Inn Karnal" style="width:100%">
                                </div>
                                <a class="prev" onclick="plusSlides4(-1)">&#10094;</a>
                                <a class="next" onclick="plusSlides4(1)">&#10095;</a>
                            </div>
                            <div style="text-align:center;display: none;">
                                <span class="dot4 active" onclick="currentSlide4(1)"></span> 
                                <span class="dot4" onclick="currentSlide4(2)"></span> 
                                <span class="dot4" onclick="currentSlide4(3)"></span> 
                                <span class="dot4" onclick="currentSlide4(4)"></span> 
                                <span class="dot4" onclick="currentSlide4(5)"></span> 
                            </div>
                        </div>
                        <span class="category"><a href="https://bookmystay.io/rooms/9082/2026-11-27/2026-11-28/2/0?utm_source=brandWebsite">Book</a></span>
                        <div class="con">
                            <h5><a href="index.php#">Suite Room With Bathtub</a></h5>
                            <div class="line"></div>
                            <div class="row facilities">
                                <div class="col col-md-7">
                                    <ul>
                                        <li><i class="flaticon-bed"></i></li>
                                        <li><i class="flaticon-bath"></i></li>
                                        <li><i class="flaticon-breakfast"></i></li>
                                        <li><i class="flaticon-towel"></i></li>
                                    </ul>
                                </div>
                                <div class="col col-md-5 text-end">
                                    <div class="permalink"><a href="https://www.comfortinnkarnal.com/rooms.php">Details <i class="ti-arrow-right"></i></a></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Promo Video -->
    <section class="video-wrapper video section-padding bg-img bg-fixed" data-overlay-dark="3" data-background="assets/images/awesome4.webp" id="wedding-bottom">
        <div class="container">
            <div class="row">
                <div class="col-md-8 offset-md-2 text-center">
                    <div class="section-subtitle"><span>A RELAXING STAY IN KARNAL</span></div>
                </div>
            </div>
            <div class="row">
                <div class="text-center col-md-12">
                </div>
            </div>
        </div>
    </section>
    <!-- Facilties -->
    <section class="facilties section-padding" id="dining-bottom">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="section-subtitle">Our Services</div>
                    <h2>Comfort Inn Karnal Hotel Facilities</h2>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6">
                    <div class="single-facility animate-box" data-animate-effect="fadeInUp">
                        <span class="flaticon-car"></span>
                        <h5>Parking Space</h5>
                        <p>Ample space for car parking</p>
                        <div class="facility-shape"> <span class="flaticon-car"></span> </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="single-facility animate-box" data-animate-effect="fadeInUp">
                        <span class="flaticon-bed"></span>
                        <h5>Room Service</h5>
                        <p>In room service</p>
                        <div class="facility-shape"> <span class="flaticon-bed"></span> </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="single-facility animate-box" data-animate-effect="fadeInUp">
                        <span class="flaticon-wifi"></span>
                        <h5>Wifi</h5>
                        <p>Complimentary free internet access. </p>
                        <div class="facility-shape"> <span class="flaticon-wifi"></span> </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="single-facility animate-box" data-animate-effect="fadeInUp">
                        <img src="assets/images/quard.svg" alt="Comfort Inn Karnal" class="gurad-svg">
                        <h5>Security</h5>
                        <p>Ensuring 24x7 safety for you and your loved ones</p>
                        <div class="facility-shape">
                            <img src="assets/images/quard.svg" alt="Good Hotels in Karnal">     
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="single-facility animate-box" data-animate-effect="fadeInUp">
                        <img src="assets/images/microphone.png" alt="Comfort Inn Karnal" class="gurad-svg">
                        <h5>Karaoke Singing</h5>
                        <p>Sing your heart out and create unforgettable memories.</p>
                        <div class="facility-shape">
                            <img src="assets/images/microphone.png" alt="Good Hotels in Karnal">     
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Testiominals -->
    <section class="testimonials" id="testimonials-bottom">
        <div class="background bg-img bg-fixed section-padding pb-0" data-background="assets/images/Facade121.jpg" data-overlay-dark="3">
            <div class="container">
                <div class="row">
                    <div class="col-md-8 offset-md-2">
                        <div class="testimonials-box">
                            <div class="head-box">
                                <h6>Testimonials</h6>
                                <h4>Guest Testimonies</h4>
                                <div class="line"></div>
                            </div>
                            <div class="owl-carousel owl-theme">
                                <div class="item">
                                    <span class="quote"><img src="assets/images/quot.png" alt="5 Star Hotels in Karnal"></span>
                                    <p>"We had a wonderful stay at karnal. The environment and the atmosphere helped us to relax. We had a very good stay."</p>
                                    <div class="info">
                                        <div class="cont"> 
                                            <h6>Suraj</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="item">
                                    <span class="quote"><img src="assets/images/quot.png" alt="3 Star Hotels in Karnal"></span>
                                    <p>"We thoroughly enjoyed our stay. The staffs were always motivated to help us. The food was excellent, the chef ensured that our pallet needs were met. The hotel ambience was lovely &amp; very serene. We look forward to coming back"</p>
                                    <div class="info">
                                        <div class="cont">
                                            <h6>Raghav</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="item">
                                    <span class="quote"><img src="assets/images/quot.png" alt="Hotel Karnal"></span>
                                    <p>"Excellent Reception, clean tidy, sweet memories. Thank you all."</p>
                                    <div class="info">
                                        <div class="cont"> 
                                            <h6>Eva Gautam</h6>
                                        </div>
                                    </div>
                                </div>
                                <div class="item">
                                    <span class="quote"><img src="assets/images/quot.png" alt="Hotel Karnal"></span>
                                    <p>"Super nice hotel! Great hotel! Everything was nice. Me and my family will surely choose it again next time we visit Helsinki. Great location, great service, friendly staff. Good value for the money. Dinner was delicious. Very comfortable and would definitely recommend it."</p>
                                    <div class="info">
                                        <div class="cont"> 
                                            <h6>Mr. Bhupendra (Aashri Automobiles)</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Services -->
    <section class="services section-padding">
        <div class="container">
            <div class="row">
                <div class="col-md-6 p-0 animate-box" data-animate-effect="fadeInLeft">
                    <div class="img left">
                        <a href="javascript:void(0);"><img src="assets/images/_DSC4087_8_9.jpg" alt="Comfort Inn Karnal"></a>
                    </div>
                </div>
                <div class="col-md-6 p-0 bg-cream valign animate-box" data-animate-effect="fadeInRight">
                    <div class="content">
                        <div class="cont text-left">
                            <h4>24x7 Restaurant</h4>
                            <p>Enjoy a variety of culinary delights at our <a href="https://www.comfortinnkarnal.com/restaurants-in-karnal.php">restaurant at Comfort Inn Karnal</a>.</p>
                            <div class="butn-dark"> <a href="https://www.comfortinnkarnal.com/restaurants.php"><span>Explore Now</span></a> </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6 bg-cream p-0 order2 valign animate-box" data-animate-effect="fadeInLeft">
                    <div class="content">
                        <div class="cont text-left">
                            <h4>Multiple Event Venues</h4>
                            <p>Host your events seamlessly in our versatile and well-equipped <a href="https://www.comfortinnkarnal.com/banquet-halls-karnal.php">event venues</a>.</p>
                            <div class="butn-dark"> <a href="https://www.comfortinnkarnal.com/banquet-halls.php"><span>Explore Now</span></a> </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6 p-0 order1 animate-box" data-animate-effect="fadeInRight">
                    <div class="img">
                        <a href="javascript:void(0);"><img src="assets/images/_DSC3875_6_7.jpg" alt="Comfort Inn Karnal"></a>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-6 p-0 animate-box" data-animate-effect="fadeInLeft">
                    <div class="img left">
                        <a href="javascript:void(0);"><img src="assets/images/rant4.webp" alt="Comfort Inn Karnal"></a>
                    </div>
                </div>
                <div class="col-md-6 p-0 bg-cream valign animate-box" data-animate-effect="fadeInRight">
                    <div class="content">
                        <div class="cont text-left">
                            <h4>Delightful Dining </h4>
                            <p>Discover diverse dining at Comfort Inn Karnal. Savour global and local flavours at Namak, where our expert chefs prepare a treat for your taste buds. From multi-cuisine delicacies to an unrivalled ambience, our restaurant promises unforgettable experiences.</p>
                            <div class="butn-dark"> <a href="https://www.comfortinnkarnal.com/restaurants.php"><span>Explore Now</span></a> </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- News -->
    <section class="news section-padding bg-blck" style="display:none;">
        <div class="container">
            <div class="row">
                <div class="col-md-12">
                    <div class="section-subtitle"><span>The Epitome of Royal Weddings</span></div>
                    <div class="section-title"><span>Curating Magnificent Wedding Ceremonies</span></div>
                </div>
            </div>
            <div class="row">
                <div class="col-md-12">
                    <div class="owl-carousel owl-theme">
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">Garden View</a>
                                </span>
                                <p>Host your parties and functions in all the grandness that it deserves in Avant (The Garden View). A 40,000 Sq.ft area that offers ample opportunities to create the desired themes and experiences, all designed according to the occasion and your expectations.</p>
                            </div>
                        </div>
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">Regal 1</a>
                                </span>
                                <p>
                                    Amaanat, the Banquet Hall at The comfortinnkarnal, is indeed a decorous place fit for all social events like weddings, ring ceremonies, business conferences, birthday parties, etc. The Banquet Hall is one of the most sought-after venues in the city owing to its state-of-the-art. 
                                </p>
                            </div>
                        </div>
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">Regal 2</a>
                                </span>
                                <p>
                                    Proffering outstanding catering and excellent ambiance to its guests, Regal 2 is one of the most sought-after banquet halls in Karnal for hosting events like birthday parties, ladies kitty parties, baby showers, corporate parties, etc. 
                                </p>
                            </div>
                        </div>
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">Amaanat</a>
                                </span>
                                <p>
                                    Amaanat, the Banquet Hall at The comfortinnkarnal, is indeed a decorous place fit for all social events like weddings, ring ceremonies, business conferences, birthday parties, etc. The Banquet Hall is one of the most sought-after venues in the city owing to its state-of-the-art facilities.  
                                </p>
                            </div>
                        </div>
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">Imperia - GBR</a>
                                </span>
                                <p>
                                    Standing true to its name with palatial entrances, enticing interiors, bedizened and walls and perfectly complementing its grand stature, Imperia- The Grand Ball Room at  comfortinnkarnal Luxury Hotels &amp; Resort is one of the most renowned spots in Karnal.  
                                </p>
                            </div>
                        </div>
                        <div class="item">
                            <div class="position-re o-hidden"> 
                                <img src="assets/images/awesome3.webp" alt="Comfort Inn Karnal">
                            </div>
                            <div class="con"> 
                                <span class="category">
                                    <a href="javascript:void(0);">The Blessings - Terrace Garden</a>
                                </span>
                                <p>
                                    Rooftop or Terrace Parties have been all the rage over the past few years. We at comfortinnkarnal keep pace with upcoming trends and are always ready to cater to you with new and exciting experiences. 
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- Reservation & Booking Form -->
    <section class="testimonials" id="contact-bottom">
        <div class="background bg-img bg-fixed section-padding pb-0" data-background="assets/images/video-bg.jpg" data-overlay-dark="2">
            <div class="container">
                <div class="row">
                    <!-- Reservation -->
                    <div class="col-md-5 mb-30 mt-30">  
                        <h5>Always wanted a Dream Wedding?</h5>
                        <p class="color-1">Let’s make your dreams come true</p>
                        <div class="reservations mb-30">
                            <div class="icon color-1"><span class="flaticon-call"></span></div>
                            <div class="text">
                                <p class="color-1">Get a free Quote</p> 
                                <a class="color-1" href="tel:+91 9138636361">+91 9138636361</a>
                            </div>
                        </div>
                        <p><i class="ti-check"></i><small>Call us, it's toll-free.</small></p>
                    </div>
                    <!-- Booking Form -->
                    <div class="col-md-5 offset-md-2">
                        <div class="booking-box">
                            <div class="head-box">
                                <h6>Rooms &amp; Suites</h6>
                                <h4>Hotel Booking Form</h4>
                            </div>
                            <div class="booking-inner clearfix">
                                <form action="index.php" class="form1 clearfix">
                                    <div class="row">
                                        <div class="col-md-12">
                                            <div class="input1_wrapper">
                                                <label>Name</label>
                                                <div class="input1_inner">
                                                    <input type="text" class="form-control emptycls" placeholder="Your Name" id="fname_2">
                                                    <span id="fname_2_error" style="font-size: 13px;color: red;display: none; margin-left: 7px;">This is required</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-12">
                                            <div class="input1_wrapper">
                                                <label>Phone Number</label>
                                                <div class="input1_inner">
                                                    <input type="text" class="form-control emptycls" placeholder="Phone Number" id="phone_2">
                                                    <span id="phone_2_error" style="font-size: 13px;color: red;display: none; margin-left: 7px;">This is required</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-12">
                                            <div class="input1_wrapper">
                                                <label>Check in</label>
                                                <div class="input1_inner">
                                                    <input type="text" class="form-control input emptycls" placeholder="Check in" id="chcek_in_2">
                                                    <span id="chcek_in_2_error" style="font-size: 13px;color: red;display: none; margin-left: 7px;">This is required</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <div class="input1_wrapper">
                                                <label>Check out</label>
                                                <div class="input1_inner">
                                                    <input type="text" class="form-control input emptycls" id="chcek_out_2" placeholder="Check out">
                                                    <span id="chcek_out_2_error" style="font-size: 13px;color: red;display: none; margin-left: 7px;">This is required</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <div class="select1_wrapper">
                                                <label>Adults</label>
                                                <div class="select1_inner">
                                                    <select class="select2 select" id="guests_2" style="width: 100%">
                                                        <option value="1">1 Adult</option>
                                                        <option value="2">2 Adults</option>
                                                        <option value="3">3 Adults</option>
                                                        <option value="4">4 Adults</option>
                                                        <option value="5">5 Adults</option>
                                                        <option value="6">6 Adults</option>
                                                        <option value="7">7 Adults</option>
                                                        <option value="8">8 Adults</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div class="col-md-12">
                                            <button type="button" class="btn-form1-submit mt-15" id="submitbtn_2" onclick="validateData_2()">Enquire Now</button>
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
    <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13848.582801130178!2d76.9516362!3d29.8023348!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390e699ef65138a3%3A0x4153c859a1a07750!2sComfort%20inn%20Karnal!5e0!3m2!1sen!2sin!4v1726657125804!5m2!1sen!2sin" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
<?php
include __DIR__ . '/includes/footer.php';
?>
