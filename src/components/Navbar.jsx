import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import TopBar from './TopBar';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollPos > 10);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // When changing route, close mobile menu and check scroll position
  useEffect(() => {
    setIsOpen(false);

    const checkScroll = () => {
      const scrollPos =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollPos > 10);
    };

    checkScroll();
    const rafId = requestAnimationFrame(checkScroll);
    const timer1 = setTimeout(checkScroll, 50);
    const timer2 = setTimeout(checkScroll, 150);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [location.pathname, location.hash]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Info Bar */}
      <TopBar isScrolled={isScrolled} />

      {/* Main Navigation */}
      <header
        className={`site-header ${isScrolled ? 'scrolled' : 'header-transparent'} ${isOpen ? 'menu-open' : ''}`}
        id="top"
        style={{ top: isScrolled ? '0' : 'var(--topbar-height, 40px)' }}
      >
        <div className="container nav-wrap">
          <Link to="/" className="brand" aria-label="Bento Clay Tech home" onClick={closeMenu}>
            <img
              src="/assets/bentoclay-logo.webp"
              alt="Bento Clay Tech logo"
              width="110"
              height="73"
              style={{ height: 'auto' }}
            />
          </Link>

          <button
            className={`menu-btn ${isOpen ? 'active' : ''}`}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onClick={toggleMenu}
            type="button"
          >
            <span className="bar bar-1"></span>
            <span className="bar bar-2"></span>
          </button>

          <nav className={`nav-links ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'active-page' : '')}
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) => (isActive ? 'active-page' : '')}
              onClick={closeMenu}
            >
              Products
            </NavLink>
            <NavLink
              to="/why-us"
              className={({ isActive }) => (isActive ? 'active-page' : '')}
              onClick={closeMenu}
            >
              Why us
            </NavLink>
            <NavLink
              to="/applications"
              className={({ isActive }) => (isActive ? 'active-page' : '')}
              onClick={closeMenu}
            >
              Applications
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? 'active-page' : '')}
              onClick={closeMenu}
            >
              About
            </NavLink>
            <Link
              to="/contact#rfq"
              className="nav-cta"
              onClick={closeMenu}
            >
              Request Instant Quote <span>↗</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Backdrop overlay for smooth outside-click closing on mobile */}
      <div
        className={`mobile-backdrop ${isOpen ? 'active' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
}
