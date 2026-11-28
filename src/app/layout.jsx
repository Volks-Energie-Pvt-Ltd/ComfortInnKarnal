import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ClientPluginsInit from '../components/ClientPluginsInit';
import { SITE_META } from '../data/hotelData';

export const metadata = {
  title: SITE_META.defaultTitle,
  description: SITE_META.defaultDescription,
  icons: {
    icon: '/assets/images/favicon.ico',
  },
};

const INLINE_STYLES = `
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
`;

export default function RootLayout({ children }) {
  return (
    <html lang="zxx">
      <head>
        <link rel="icon" type="image/x-icon" href="/assets/images/favicon.ico" />
        <link rel="stylesheet" href="/assets/css/fonts.css" />
        <link rel="stylesheet" href="/assets/css/plugins.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
        <link rel="stylesheet" href="/assets/css/jquery-ui.css" />
        <style dangerouslySetInnerHTML={{ __html: INLINE_STYLES }} />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <ClientPluginsInit />
      </body>
    </html>
  );
}
