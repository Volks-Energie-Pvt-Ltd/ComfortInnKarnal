<?php
if (!isset($pageTitle)) {
    $pageTitle = 'Hotels in Karnal | 3 Star Hotels Kurukshetra Highway - Comfort Inn Karnal';
}
if (!isset($pageDescription)) {
    $pageDescription = 'Looking for best 3 star hotels in Karnal Kurukshetra Highway? Comfort Inn Karnal is best places to stay with modern amenities. Book Now';
}
?>
<!DOCTYPE html>
<html lang="zxx">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
    <title><?php echo htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8'); ?></title>
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
    <meta name="description" content="<?php echo htmlspecialchars($pageDescription, ENT_QUOTES, 'UTF-8'); ?>">
    <link rel="stylesheet" href="assets/css/fonts.css">
    <link rel="stylesheet" href="assets/css/plugins.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="assets/css/jquery-ui.css">
    <style>
* {box-sizing: border-box}
.mySlides1 {display: none}
.mySlides2 {display: none}
.mySlides3 {display: none}
.mySlides4 {display: none}

/* Slideshow container */
.slideshow-container {
  max-width: 1000px;
  position: relative;
  margin: auto;
}

.modal-body img {
    height: 28rem;
}

#myBtn {
    margin-bottom: 20px;
}

/* Next & previous buttons */
.prev, .next {
  cursor: pointer;
  position: absolute;
  top: 42%;
  width: auto;
  padding: 16px;
  margin-top: -22px;
  color: white;
  font-weight: bold;
  font-size: 18px;
  transition: 0.6s ease;
  border-radius: 0 3px 3px 0;
  user-select: none;
}

/* Position the "next button" to the right */
.next {
  right: 0;
  border-radius: 3px 0 0 3px;
}

/* On hover, add a black background color with a little bit see-through */
.prev:hover, .next:hover {
  background-color: rgba(0,0,0,0.8);
}

/* Number text (1/3 etc) */
.numbertext {
  color: #f2f2f2;
  font-size: 12px;
  padding: 8px 12px;
  position: absolute;
  top: 0;
}

/* The dots/bullets/indicators */
.dot1, .dot2, .dot3, .dot4 {
  cursor: pointer;
  height: 15px;
  width: 15px;
  margin: 0 2px;
  background-color: #bbb;
  border-radius: 50%;
  display: inline-block;
  transition: background-color 0.6s ease;
}

/* On smaller screens, decrease text size */
@media only screen and (max-width: 300px) {
  .prev, .next, .text {font-size: 11px}
}
    </style>

    <style type="text/css">
html {
  scroll-behavior: smooth;
}

.btn-close {
    top: 0.5rem;
    right: 0.5rem;
    color: white;
}

.modal-header {
    padding: 1rem;
}

#more {display: none;}

.fade:not(.show) {
    opacity: 1;
}

.aboutimg {
    object-fit: cover;
}

#ui-datepicker-div {
    z-index: 9999 !important;
}
    </style>
</head>
<body>
    <!-- Preloader -->
    <div class="preloader-bg"></div>
    <div id="preloader">
        <div id="preloader-status">
            <div class="preloader-position loader"> <span></span> </div>
        </div>
    </div>
    <!-- Progress scroll totop -->
    <div class="progress-wrap cursor-pointer">
        <svg class="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
            <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"></path>
        </svg>
    </div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-md">
        <div class="container">
            <!-- Logo -->
            <div class="logo-wrapper navbar-brand valign">
                <a href="index.php">
                    <div class="logo">
                        <img src="assets/images/newlogo.webp" class="logo-img" alt="Hotels in Karnal">
                    </div>
                </a>
            </div>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbar" aria-controls="navbar" aria-expanded="false" aria-label="Toggle navigation"> <span class="navbar-toggler-icon"><i class="ti-menu"></i></span> </button>
            
            <!-- Navbar links -->
            <div class="collapse navbar-collapse" id="navbar">
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="index.php">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/hotel-rooms.php">Rooms</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/restaurants.php">Dining</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/banquet-halls.php">Banquet Halls</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/hotel-offers.php">Offers</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/blog">Blogs</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://www.comfortinnkarnal.com/contact.php">Contact Us</a></li>
                </ul>
            </div>
        </div>
    </nav>
