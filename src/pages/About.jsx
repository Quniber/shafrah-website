import { useTranslation } from 'react-i18next';
import { Link } from '../components/common/LangLink';
import { motion } from 'framer-motion';
import { Target, Compass, Award, Lightbulb, Shield, Users, ArrowRight, ArrowLeft, Calendar, MapPin, UsersRound, Sparkles } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const About = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const values = [
    { icon: Award, key: 'excellence' },
    { icon: Lightbulb, key: 'innovation' },
    { icon: Shield, key: 'integrity' },
    { icon: Users, key: 'partnership' },
  ];

  const facts = [
    { icon: Calendar, label: isRTL ? 'تأسست' : 'Founded', value: '2024' },
    { icon: MapPin, label: isRTL ? 'المقر' : 'Location', value: isRTL ? 'قطر' : 'Qatar' },
    { icon: UsersRound, label: isRTL ? 'الفريق' : 'Team', value: isRTL ? '+10 خبراء' : '10+ experts' },
    { icon: Sparkles, label: isRTL ? 'التركيز' : 'Focus', value: isRTL ? 'التميّز الرقمي' : 'Digital Excellence' },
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
              {isRTL ? 'تأسست في 2024 · قطر' : 'Founded 2024 · Qatar'}
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-1" style={{ marginBottom: '20px' }}>
              {t('about.title')}
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)', color: 'var(--muted)', lineHeight: 1.7 }}>
              {isRTL ? 'نبني مستقبل الحلول الرقمية، سطراً برمجياً تلو الآخر.' : 'Building the future of digital solutions, one line of code at a time.'}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom">
          <div className="about-story-grid">
            {/* Story text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '14px' }}>
                {isRTL ? 'قصتنا' : 'Our Story'}
              </span>
              <div style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.85 }}>
                {t('about.story').split('\n\n').map((paragraph, index) => (
                  <p key={index} style={{ marginBottom: '18px' }}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* At-a-glance facts card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <div
                style={{
                  background: 'var(--bg-soft)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '32px',
                  position: 'sticky',
                  top: '100px',
                }}
              >
                <h3 className="heading-3" style={{ marginBottom: '22px' }}>
                  {isRTL ? 'لمحة سريعة' : 'At a glance'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {facts.map((fact, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <span
                        aria-hidden="true"
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          background: i % 2 === 1 ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <fact.icon size={20} color={i % 2 === 1 ? '#d9901a' : '#1a6a9a'} />
                      </span>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500 }}>{fact.label}</div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--ink)' }}>
                          {fact.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ VISION & MISSION ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container-custom">
          <motion.div className="grid-2-vm" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {[
              { icon: Target, k: 'vision', gold: false },
              { icon: Compass, k: 'mission', gold: true },
            ].map((card) => (
              <motion.div
                key={card.k}
                variants={fadeUp}
                className="card"
                style={{ textAlign: isRTL ? 'right' : 'left', padding: '40px' }}
              >
                <div
                  className="icon-box"
                  style={{
                    margin: 0,
                    marginBottom: '22px',
                    backgroundColor: card.gold ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                  }}
                >
                  <card.icon size={26} color={card.gold ? '#d9901a' : '#1a6a9a'} aria-hidden="true" />
                </div>
                <h2 className="heading-3" style={{ fontSize: '1.5rem', marginBottom: '14px' }}>
                  {t(`about.${card.k}.title`)}
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.8 }}>
                  {t(`about.${card.k}.description`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <h2 className="heading-2" style={{ marginBottom: '14px' }}>{t('about.values.title')}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>
              {isRTL ? 'المبادئ التي توجّه كل ما نقوم به' : 'The principles that guide everything we do'}
            </p>
          </motion.div>

          <motion.div className="grid-4" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {values.map((value, index) => {
              const gold = index % 2 === 1;
              return (
                <motion.div key={value.key} variants={fadeUp} className="card" style={{ textAlign: isRTL ? 'right' : 'left' }}>
                  <div
                    className="icon-box"
                    style={{
                      margin: 0,
                      marginBottom: '18px',
                      backgroundColor: gold ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                    }}
                  >
                    <value.icon size={24} color={gold ? '#d9901a' : '#1a6a9a'} aria-hidden="true" />
                  </div>
                  <h3 className="heading-3" style={{ fontSize: '1.18rem', marginBottom: '10px' }}>
                    {t(`about.values.${value.key}.title`)}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {t(`about.values.${value.key}.description`)}
                  </p>
                </motion.div>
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
              padding: 'clamp(48px, 7vw, 80px) clamp(24px, 6vw, 72px)',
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
                {isRTL ? 'هل أنت مستعد لبناء شيء مذهل؟' : 'Ready to build something amazing?'}
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.72)', marginBottom: '32px', fontSize: '1.06rem', lineHeight: 1.7 }}>
                {isRTL ? 'دعنا نحوّل أفكارك إلى تميّز رقمي معاً.' : "Let's transform your ideas into digital excellence together."}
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
        .about-story-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: start;
        }
        .grid-2-vm {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .grid-2-vm {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 1024px) {
          .about-story-grid {
            grid-template-columns: 1.5fr 1fr;
            gap: 64px;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
