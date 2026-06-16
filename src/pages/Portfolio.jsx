import { useTranslation } from 'react-i18next';
import { Link } from '../components/common/LangLink';
import { motion } from 'framer-motion';
import { Check, Smartphone, Globe, ExternalLink, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { projects } from '../data/projects';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const Portfolio = () => {
  const { t } = useTranslation();
  const { isRTL, currentLanguage } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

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
            insetInlineEnd: '-40px',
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
              {t('portfolio.subtitle')}
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-1" style={{ marginBottom: '20px' }}>
              {t('portfolio.title')}
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)', color: 'var(--muted)', lineHeight: 1.7 }}>
              {t('portfolio.intro')}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom">
          <motion.div
            className="portfolio-grid"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {projects.map((project) => {
              const isWeb = project.category === 'web';
              const isWhiteLogo = project.id === 'beauty-porter' || project.logoBg === 'light';
              const TypeIcon = isWeb ? Globe : Smartphone;
              const typeLabel = isWeb
                ? (isRTL ? 'موقع إلكتروني' : 'Website')
                : (isRTL ? 'تطبيق جوال' : 'Mobile App');
              return (
                <motion.article
                  key={project.id}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  style={{
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-xs)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px',
                      padding: '28px 28px 0',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        background: isWhiteLogo ? '#fff' : project.color,
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <img
                        src={project.logo}
                        alt={project.title[currentLanguage]}
                        loading="lazy"
                        style={{
                          width: isWhiteLogo ? '52px' : '64px',
                          height: isWhiteLogo ? '52px' : '64px',
                          objectFit: 'contain',
                          borderRadius: isWhiteLogo ? '0' : '16px',
                        }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h2 className="heading-3" style={{ fontSize: '1.35rem', marginBottom: '8px' }}>
                        {project.title[currentLanguage]}
                      </h2>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '0.8rem',
                            color: 'var(--primary)',
                            fontWeight: 600,
                          }}
                        >
                          <TypeIcon size={14} aria-hidden="true" />
                          {typeLabel}
                        </span>
                        <span
                          style={{
                            padding: '3px 10px',
                            background: 'rgba(245, 166, 35, 0.13)',
                            borderRadius: '6px',
                            color: 'var(--accent-dark)',
                            fontSize: '0.74rem',
                            fontWeight: 600,
                          }}
                        >
                          {project.status[currentLanguage]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ padding: '20px 28px 0', color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.75 }}>
                    {project.description[currentLanguage]}
                  </p>

                  {/* Features */}
                  <div style={{ padding: '22px 28px 0' }}>
                    <h3 style={{ fontSize: '0.78rem', fontWeight: 600, textTransform: isRTL ? 'none' : 'uppercase', letterSpacing: isRTL ? 0 : '0.1em', color: 'var(--muted)', marginBottom: '14px', fontFamily: isRTL ? 'var(--font-ar)' : 'var(--font-display)' }}>
                      {isRTL ? 'أبرز المميزات' : 'Key Features'}
                    </h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '9px' }}>
                      {project.features[currentLanguage].map((feature, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--ink-soft)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                          <span
                            aria-hidden="true"
                            style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '6px',
                              background: 'rgba(26, 106, 154, 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              marginTop: '1px',
                            }}
                          >
                            <Check size={12} color="#1a6a9a" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Platforms + Tech footer */}
                  <div style={{ padding: '22px 28px 28px', marginTop: 'auto' }}>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '18px' }}>
                      <h3 style={{ fontSize: '0.78rem', fontWeight: 600, textTransform: isRTL ? 'none' : 'uppercase', letterSpacing: isRTL ? 0 : '0.1em', color: 'var(--muted)', marginBottom: '12px', fontFamily: isRTL ? 'var(--font-ar)' : 'var(--font-display)' }}>
                        {isRTL ? 'المنصات والتقنيات' : 'Platforms & Tech'}
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {project.platforms.map((platform) => (
                          <span
                            key={platform}
                            style={{
                              padding: '5px 12px',
                              background: 'var(--bg-soft)',
                              border: '1px solid var(--border)',
                              borderRadius: '8px',
                              color: 'var(--ink-soft)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                            }}
                          >
                            {platform}
                          </span>
                        ))}
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              padding: '5px 12px',
                              background: 'rgba(26, 106, 154, 0.07)',
                              borderRadius: '8px',
                              color: 'var(--primary)',
                              fontSize: '0.8rem',
                              fontWeight: 600,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {isWeb && project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '7px',
                            marginTop: '18px',
                            color: 'var(--primary)',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            textDecoration: 'none',
                          }}
                        >
                          {isRTL ? 'زيارة الموقع' : 'Visit live site'}
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section" style={{ background: 'var(--bg)', paddingTop: 0 }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            style={{
              position: 'relative',
              background: 'var(--deep)',
              borderRadius: '24px',
              padding: 'clamp(48px, 7vw, 72px) clamp(24px, 6vw, 72px)',
              textAlign: 'center',
              overflow: 'hidden',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
                maskImage: 'radial-gradient(circle at 80% 20%, black, transparent 60%)',
                WebkitMaskImage: 'radial-gradient(circle at 80% 20%, black, transparent 60%)',
                pointerEvents: 'none',
              }}
            />
            <div style={{ position: 'relative', maxWidth: '560px', margin: '0 auto' }}>
              <h2 className="heading-2" style={{ color: 'white', marginBottom: '16px' }}>
                {isRTL ? 'مشروعك القادم يبدأ هنا' : 'Your next project starts here'}
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.72)', marginBottom: '32px', fontSize: '1.06rem', lineHeight: 1.7 }}>
                {t('contact.intro')}
              </p>
              <Link to="/contact" className="btn btn-accent">
                {t('hero.cta1')}
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .portfolio-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        @media (min-width: 768px) {
          .portfolio-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
