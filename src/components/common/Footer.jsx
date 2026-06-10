import { Link } from './LangLink';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../hooks/useLanguage';
import { Mail, Phone, MapPin, Clock, Linkedin, Instagram, Twitter, Github } from 'lucide-react';

// Shafrah official brand mark — { </> } code glyph, footer (on-dark) variant
const FooterMark = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <path d="M25 20 Q15 20 15 30 L15 42 Q15 50 8 50 Q15 50 15 58 L15 70 Q15 80 25 80" fill="none" stroke="#FBF8F1" strokeWidth="6" strokeLinecap="round" />
    <path d="M75 20 Q85 20 85 30 L85 42 Q85 50 92 50 Q85 50 85 58 L85 70 Q85 80 75 80" fill="none" stroke="#FBF8F1" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 35 L28 50 L38 65" fill="none" stroke="#f5a623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M45 65 L55 35" fill="none" stroke="#FBF8F1" strokeWidth="5" strokeLinecap="round" />
    <path d="M62 35 L72 50 L62 65" fill="none" stroke="#f5a623" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Footer = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/services', label: t('nav.services') },
    { path: '/portfolio', label: t('nav.portfolio') },
    { path: '/blog', label: t('nav.blog') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const contactItems = [
    { icon: Mail, value: 'info@shafrah.qa', href: 'mailto:info@shafrah.qa', ltr: true },
    { icon: Phone, value: '+974 5000 2048', href: 'tel:+97450002048', ltr: true },
    { icon: MapPin, value: isRTL ? 'الريان، الدوحة، قطر' : 'Al Rayyan, Doha, Qatar', href: null },
    { icon: Clock, value: isRTL ? 'الأحد - الخميس، 09:00 - 16:00' : 'Sun - Thu, 09:00 - 16:00', href: null },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer
      style={{
        position: 'relative',
        background: 'var(--deep)',
        color: 'white',
        overflow: 'hidden',
        direction: isRTL ? 'rtl' : 'ltr',
        textAlign: isRTL ? 'right' : 'left',
      }}
    >
      {/* Thin brand accent rule along the top edge */}
      <div
        aria-hidden="true"
        style={{
          height: '3px',
          background: 'linear-gradient(90deg, var(--primary) 0%, var(--accent) 100%)',
        }}
      />

      {/* Main Footer Content */}
      <div
        className="container-custom"
        style={{ position: 'relative', zIndex: 10, paddingTop: '80px', paddingBottom: '40px' }}
      >
        <div className="footer-grid">
          {/* Logo & Tagline */}
          <div>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '22px',
                textDecoration: 'none',
              }}
              aria-label={isRTL ? 'شفرة — الصفحة الرئيسية' : 'Shafrah — Home'}
            >
              <FooterMark />
              <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12 }}>
                <span
                  style={{
                    fontFamily: isRTL ? 'var(--font-ar)' : 'var(--font-display)',
                    fontSize: '1.55rem',
                    color: 'white',
                    letterSpacing: isRTL ? 0 : '-0.01em',
                    fontWeight: 700,
                  }}
                >
                  {isRTL ? 'شفرة' : 'SHAFRAH'}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    color: 'rgba(255, 255, 255, 0.5)',
                    letterSpacing: '0.04em',
                    fontWeight: 500,
                  }}
                >
                  {isRTL ? 'SHAFRAH' : 'شفرة'}
                </span>
              </span>
            </Link>
            <p
              style={{
                color: 'rgba(251, 248, 241, 0.62)',
                fontSize: '0.95rem',
                lineHeight: 1.8,
                marginBottom: '26px',
                maxWidth: '320px',
              }}
            >
              {t('footer.tagline')}
            </p>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="footer-social"
                >
                  <social.icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">
              <span className="footer-heading__diamond" aria-hidden="true" />
              {t('footer.quickLinks')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {quickLinks.map((link) => (
                <li key={link.path} style={{ marginBottom: '12px' }}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-heading">
              <span className="footer-heading__diamond" aria-hidden="true" />
              {t('services.title')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['web', 'mobile', 'software', 'design'].map((service) => (
                <li key={service} style={{ marginBottom: '12px' }}>
                  <Link to="/services" className="footer-link">
                    {t(`services.${service}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="footer-heading">
              <span className="footer-heading__diamond" aria-hidden="true" />
              {t('footer.contactUs')}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {contactItems.map((item, index) => (
                <li
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <item.icon size={15} style={{ color: '#f5a623' }} />
                  </span>
                  {item.href ? (
                    <a href={item.href} className="footer-link" style={{ fontSize: '0.92rem' }}>
                      <span dir={item.ltr ? 'ltr' : undefined}>{item.value}</span>
                    </a>
                  ) : (
                    <span style={{ color: 'rgba(251, 248, 241, 0.62)', fontSize: '0.92rem' }}>
                      {item.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: '64px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(251, 248, 241, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          {/* Made in Qatar */}
          <div
            style={{
              fontSize: '0.85rem',
              color: 'rgba(255, 255, 255, 0.5)',
            }}
          >
            {t('footer.madeIn')}
          </div>

          {/* Legal Links */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '8px 18px',
              fontSize: '0.875rem',
            }}
          >
            <Link to="/refund-policy" className="footer-link">
              {t('footer.refundPolicy')}
            </Link>
            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }} aria-hidden="true">•</span>
            <Link to="/terms" className="footer-link">
              {t('footer.terms')}
            </Link>
          </div>

          <p style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.88rem', textAlign: 'center' }}>
            {t('footer.copyright')}
          </p>
        </div>
      </div>

      <style>{`
        .footer-heading {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-display);
          font-size: 0.82rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 22px;
          color: rgba(255, 255, 255, 0.5);
        }
        [dir='rtl'] .footer-heading {
          font-family: var(--font-ar);
          font-weight: 700;
          letter-spacing: 0;
          text-transform: none;
          font-size: 0.95rem;
        }
        .footer-heading__diamond {
          width: 14px;
          height: 2px;
          border-radius: 2px;
          background: var(--accent);
          flex-shrink: 0;
        }
        .footer-link {
          color: rgba(255, 255, 255, 0.66);
          text-decoration: none;
          font-size: 0.95rem;
          transition: color 0.2s ease, padding 0.2s ease;
        }
        .footer-link:hover {
          color: #f5a623;
          padding-inline-start: 5px;
        }
        .footer-social {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.72);
          transition: all 0.2s ease;
        }
        .footer-social:hover {
          background: rgba(245, 166, 35, 0.14);
          border-color: #f5a623;
          color: #f5a623;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
