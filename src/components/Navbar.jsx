'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '../data/hotelData';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const pathEl = pathRef.current;
    let pathLength = 0;
    if (pathEl) {
      pathLength = pathEl.getTotalLength();
      pathEl.style.strokeDasharray = `${pathLength} ${pathLength}`;
      pathEl.style.strokeDashoffset = `${pathLength}`;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setScrolled(scrollY > 100);
      setShowProgress(scrollY > 150);

      if (pathEl && pathLength > 0) {
        const height = document.documentElement.scrollHeight - window.innerHeight;
        const progress = height > 0 ? pathLength - (scrollY * pathLength) / height : pathLength;
        pathEl.style.strokeDashoffset = `${progress}`;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Progress scroll totop */}
      <div
        className={`progress-wrap cursor-pointer${showProgress ? ' active-progress' : ''}`}
        onClick={scrollToTop}
      >
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path ref={pathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"></path>
        </svg>
      </div>

      {/* Navbar */}
      <nav className={`navbar navbar-expand-md${scrolled ? ' nav-scroll' : ''}`}>
        <div className="container">
          {/* Logo */}
          <div className="logo-wrapper navbar-brand valign">
            <Link href="/">
              <div className="logo">
                <img src="/assets/images/newlogo.webp" className="logo-img" alt="Hotels in Karnal" />
              </div>
            </Link>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            aria-controls="navbar"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar-toggler-icon">
              <i className="ti-menu"></i>
            </span>
          </button>

          {/* Navbar links */}
          <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`} id="navbar">
            <ul className="navbar-nav ms-auto">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li className="nav-item" key={item.href}>
                    <Link
                      className={`nav-link${isActive ? ' active' : ''}`}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
