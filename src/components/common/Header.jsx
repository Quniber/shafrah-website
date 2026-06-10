import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { Link } from './LangLink';
import { stripLangPrefix } from '../../utils/locale';
import { Menu, X, Globe } from 'lucide-react';

// Shafrah official brand mark — { </> } code glyph (matches logo.png / favicon.svg)
const ShafrahMark = ({ size = 36 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <path d="M25 20 Q15 20 15 30 L15 42 Q15 50 8 50 Q15 50 15 58 L15 70 Q15 80 25 80" fill="none" stroke="#1a6a9a" strokeWidth="6" strokeLinecap="round" />
    <path d="M75 20 Q85 20 85 30 L85 42 Q85 50 92 50 Q85 50 85 58 L85 70 Q85 80 75 80" fill="none" stroke="#1a6a9a" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 35 L28 50 L38 65" fill="none" stroke="#f5a623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M45 65 L55 35" fill="none" stroke="#1a3a4a" strokeWidth="5" strokeLinecap="round" />
    <path d="M62 35 L72 50 L62 65" fill="none" stroke="#f5a623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Header = () => {
  const { t } = useTranslation();
  const { currentLanguage, toggleLanguage, isRTL } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname);

  // Close the mobile menu whenever the route changes (adjust-state-during-render)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/portfolio', label: t('nav.portfolio') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const isActive = (path) => stripLangPrefix(location.pathname) === path;

  return (
    <header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <nav className="container-custom" aria-label={isRTL ? 'التنقل الرئيسي' : 'Main navigation'}>
        <div className="site-header__bar">
          {/* Logo */}
          <Link to="/" className="site-logo" aria-label={isRTL ? 'شفرة — الصفحة الرئيسية' : 'Shafrah — Home'}>
            <ShafrahMark />
            <span className="site-logo__text">
              <span className="site-logo__name">{isRTL ? 'شفرة' : 'SHAFRAH'}</span>
              <span className="site-logo__alt">{isRTL ? 'SHAFRAH' : 'شفرة'}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="desktop-nav site-nav">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`site-nav__link ${isActive(link.path) ? 'site-nav__link--active' : ''}`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side — language toggle & CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={toggleLanguage}
              className="lang-toggle"
              aria-label={currentLanguage === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
            >
              <Globe size={17} aria-hidden="true" />
              <span>{currentLanguage === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            <Link to="/contact" className="desktop-nav header-cta">
              {t('nav.getQuote')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mobile-menu-btn"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? (isRTL ? 'إغلاق القائمة' : 'Close menu') : (isRTL ? 'فتح القائمة' : 'Open menu')}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-nav" style={{ textAlign: isRTL ? 'right' : 'left' }}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`mobile-nav__link ${isActive(link.path) ? 'mobile-nav__link--active' : ''}`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="mobile-nav__cta"
            >
              {t('nav.getQuote')}
            </Link>
          </div>
        )}
      </nav>

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid transparent;
          transition: box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
        }
        .site-header--scrolled {
          background: rgba(255, 255, 255, 0.96);
          border-bottom-color: var(--border);
          box-shadow: 0 4px 20px rgba(20, 32, 43, 0.05);
        }
        .site-header__bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 76px;
        }
        .site-logo {
          display: flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
        }
        .site-logo__text {
          display: flex;
          flex-direction: column;
          line-height: 1.08;
        }
        .site-logo__name {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        [dir='rtl'] .site-logo__name {
          font-family: var(--font-ar);
          letter-spacing: 0;
          font-size: 1.4rem;
        }
        .site-logo__alt {
          font-family: var(--font-display);
          font-size: 0.72rem;
          font-weight: 500;
          color: var(--muted);
          letter-spacing: 0.04em;
        }
        [dir='rtl'] .site-logo__alt {
          font-family: var(--font-display);
        }
        .site-nav {
          align-items: center;
          gap: 2px;
        }
        .site-nav__link {
          position: relative;
          padding: 9px 14px;
          font-size: 0.94rem;
          font-weight: 500;
          color: var(--muted);
          text-decoration: none;
          border-radius: 8px;
          transition: color 0.2s ease, background 0.2s ease;
        }
        .site-nav__link::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 14px;
          right: 14px;
          height: 2px;
          border-radius: 2px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.22s ease;
        }
        .site-nav__link:hover {
          color: var(--ink);
          background: var(--bg-soft);
        }
        .site-nav__link--active {
          color: var(--primary);
          font-weight: 600;
        }
        .site-nav__link--active::after {
          transform: scaleX(1);
        }
        .lang-toggle {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          font-family: var(--font-body);
          font-size: 0.86rem;
          font-weight: 600;
          color: var(--ink);
          background: transparent;
          border: 1.5px solid var(--border);
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .lang-toggle:hover {
          border-color: var(--primary);
          color: var(--primary);
        }
        .header-cta {
          padding: 11px 22px;
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
          background: var(--primary);
          border-radius: 10px;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(26, 106, 154, 0.22);
          transition: all 0.2s ease;
        }
        .header-cta:hover {
          background: var(--primary-dark);
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(20, 85, 128, 0.28);
        }
        .mobile-menu-btn {
          display: flex;
          padding: 9px;
          color: var(--ink);
          background: transparent;
          border: 1.5px solid var(--border);
          border-radius: 10px;
          cursor: pointer;
        }
        .mobile-nav {
          padding: 12px 0 18px;
          border-top: 1px solid var(--border);
        }
        .mobile-nav__link {
          display: block;
          padding: 12px 16px;
          font-size: 1rem;
          font-weight: 500;
          color: var(--muted);
          text-decoration: none;
          border-radius: 10px;
        }
        .mobile-nav__link--active {
          color: var(--primary);
          font-weight: 600;
          background: rgba(26, 106, 154, 0.07);
        }
        .mobile-nav__cta {
          display: block;
          text-align: center;
          margin-top: 14px;
          padding: 13px 24px;
          font-weight: 600;
          color: white;
          background: var(--primary);
          border-radius: 10px;
          text-decoration: none;
        }
        .desktop-nav {
          display: none;
        }
        @media (min-width: 880px) {
          .desktop-nav {
            display: flex !important;
          }
          .header-cta.desktop-nav {
            display: inline-flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-nav {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
