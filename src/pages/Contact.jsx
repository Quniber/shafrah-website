import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const Contact = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://email-api.shafrah.qa/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: t('contact.form.success') });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.message || t('contact.form.error') });
      }
    } catch (error) {
      setStatus({ type: 'error', message: t('contact.form.error') });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: t('contact.info.email'), value: 'info@shafrah.qa', href: 'mailto:info@shafrah.qa', ltr: true },
    { icon: Phone, label: t('contact.info.phone'), value: '+974 5000 2048', href: 'tel:+97450002048', ltr: true },
    { icon: MapPin, label: t('contact.info.address'), value: isRTL ? 'الريان، الدوحة، قطر' : 'Al Rayyan, Doha, Qatar', href: null },
    { icon: Clock, label: t('contact.info.hours'), value: isRTL ? 'الأحد - الخميس، 09:00 - 16:00' : 'Sun - Thu, 09:00 - 16:00', href: null },
  ];

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* ============ HERO ============ */}
      <section
        style={{
          position: 'relative',
          background: 'var(--bg-soft)',
          borderBottom: '1px solid var(--border)',
          padding: 'clamp(56px, 8vw, 80px) 0',
          overflow: 'hidden',
        }}
      >
        <div
          className="dot-grid"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-30px',
            insetInlineStart: '-40px',
            width: '300px',
            height: '300px',
            opacity: 0.6,
            maskImage: 'radial-gradient(circle at center, black, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div className="container-custom" style={{ position: 'relative', zIndex: 5 }}>
          <motion.div variants={stagger} initial="hidden" animate="show" style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
            <motion.span variants={fadeUp} className="eyebrow" style={{ display: 'inline-block', marginBottom: '16px' }}>
              {isRTL ? 'تواصل معنا' : "Let's Connect"}
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-1" style={{ marginBottom: '20px' }}>
              {t('contact.title')}
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)', color: 'var(--muted)', lineHeight: 1.7 }}>
              {t('contact.intro')}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom">
          <div className="contact-grid">
            {/* ---- Info column ---- */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="heading-3" style={{ fontSize: '1.4rem', marginBottom: '24px' }}>
                {isRTL ? 'معلومات التواصل' : 'Contact information'}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {contactInfo.map((item, index) => {
                  const gold = index % 2 === 1;
                  const inner = (
                    <>
                      <span
                        aria-hidden="true"
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          background: gold ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <item.icon size={22} color={gold ? '#d9901a' : '#1a6a9a'} />
                      </span>
                      <div style={{ textAlign: isRTL ? 'right' : 'left' }}>
                        <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: '3px', fontWeight: 500 }}>{item.label}</p>
                        <p style={{ color: 'var(--ink)', fontSize: '1.02rem', fontWeight: 600 }}>
                          <span dir={item.ltr ? 'ltr' : undefined}>{item.value}</span>
                        </p>
                      </div>
                    </>
                  );
                  const baseStyle = {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '18px',
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    boxShadow: 'var(--shadow-xs)',
                    textDecoration: 'none',
                  };
                  return item.href ? (
                    <a key={index} href={item.href} className="contact-info-card" style={baseStyle}>
                      {inner}
                    </a>
                  ) : (
                    <div key={index} className="contact-info-card" style={baseStyle}>
                      {inner}
                    </div>
                  );
                })}
              </div>

              {/* Location panel */}
              <div
                style={{
                  marginTop: '24px',
                  padding: '28px',
                  borderRadius: '16px',
                  background: 'var(--bg-soft)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(26, 106, 154, 0.09)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MapPin size={22} color="#1a6a9a" />
                </span>
                <div>
                  <p style={{ color: 'var(--ink)', fontWeight: 600, marginBottom: '2px' }}>
                    {isRTL ? 'مقرنا' : 'Our location'}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem' }}>
                    {isRTL ? 'الريان، الدوحة، قطر' : 'Al Rayyan, Doha, Qatar'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ---- Form column ---- */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'clamp(28px, 4vw, 40px)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                <h2 className="heading-3" style={{ fontSize: '1.4rem', marginBottom: '26px' }}>
                  {isRTL ? 'أرسل لنا رسالة' : 'Send us a message'}
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="cf-name" className="form-label">{t('contact.form.name')}</label>
                      <input id="cf-name" type="text" name="name" value={formData.name} onChange={handleChange} required className="form-input" style={{ textAlign: isRTL ? 'right' : 'left' }} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="cf-email" className="form-label">{t('contact.form.email')}</label>
                      <input id="cf-email" type="email" name="email" value={formData.email} onChange={handleChange} required dir="ltr" className="form-input" style={{ textAlign: isRTL ? 'right' : 'left' }} />
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="cf-phone" className="form-label">{t('contact.form.phone')}</label>
                      <input id="cf-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} dir="ltr" className="form-input" style={{ textAlign: isRTL ? 'right' : 'left' }} />
                    </div>
                    <div className="form-field">
                      <label htmlFor="cf-subject" className="form-label">{t('contact.form.subject')}</label>
                      <input id="cf-subject" type="text" name="subject" value={formData.subject} onChange={handleChange} required className="form-input" style={{ textAlign: isRTL ? 'right' : 'left' }} />
                    </div>
                  </div>

                  <div className="form-field" style={{ marginBottom: '22px' }}>
                    <label htmlFor="cf-message" className="form-label">{t('contact.form.message')}</label>
                    <textarea id="cf-message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="form-input form-textarea" style={{ textAlign: isRTL ? 'right' : 'left' }} />
                  </div>

                  {status.message && (
                    <div
                      role="status"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 16px',
                        borderRadius: '12px',
                        marginBottom: '22px',
                        background: status.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(225, 88, 78, 0.1)',
                        border: `1px solid ${status.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(225, 88, 78, 0.3)'}`,
                      }}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle size={20} style={{ color: '#10b981', flexShrink: 0 }} />
                      ) : (
                        <AlertCircle size={20} style={{ color: '#e1584e', flexShrink: 0 }} />
                      )}
                      <span style={{ color: status.type === 'success' ? '#0f8a64' : '#c4423a', fontSize: '0.95rem' }}>
                        {status.message}
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-accent"
                    style={{ width: '100%', cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }}
                  >
                    {isSubmitting ? (
                      <span>{t('contact.form.sending')}</span>
                    ) : (
                      <>
                        <span>{t('contact.form.send')}</span>
                        <Send size={18} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: start;
        }
        .contact-info-card {
          transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
        }
        .contact-info-card:hover {
          border-color: rgba(26, 106, 154, 0.32);
          box-shadow: var(--shadow-soft);
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .form-field {
          margin-bottom: 16px;
        }
        .form-label {
          display: block;
          color: var(--ink-soft);
          font-size: 0.88rem;
          margin-bottom: 7px;
          font-weight: 600;
        }
        .form-input {
          width: 100%;
          padding: 13px 15px;
          background: var(--bg-soft);
          border: 1.5px solid var(--border);
          border-radius: 10px;
          color: var(--ink);
          font-size: 1rem;
          font-family: var(--font-body);
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        [dir='rtl'] .form-input {
          font-family: "Cairo", sans-serif;
        }
        .form-input::placeholder {
          color: var(--muted);
        }
        .form-input:focus {
          background: #fff;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(26, 106, 154, 0.12);
        }
        .form-textarea {
          resize: vertical;
          min-height: 130px;
        }
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 1.2fr;
            gap: 56px;
          }
        }
        @media (max-width: 560px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Contact;
