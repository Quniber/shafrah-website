import { useTranslation } from 'react-i18next';
import { Link } from '../components/common/LangLink';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Globe,
  Smartphone,
  Code,
  Palette,
  Award,
  Zap,
  Settings,
  HeadphonesIcon,
  Star,
  Quote,
  Check,
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { projects } from '../data/projects';

// Shafrah official brand mark — { </> } code glyph
const ShafrahMark = ({ size = 40, brace = '#1a6a9a', angle = '#f5a623', slash = '#1a3a4a' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ display: 'block' }}>
    <path d="M25 20 Q15 20 15 30 L15 42 Q15 50 8 50 Q15 50 15 58 L15 70 Q15 80 25 80" fill="none" stroke={brace} strokeWidth="6" strokeLinecap="round" />
    <path d="M75 20 Q85 20 85 30 L85 42 Q85 50 92 50 Q85 50 85 58 L85 70 Q85 80 75 80" fill="none" stroke={brace} strokeWidth="6" strokeLinecap="round" />
    <path d="M38 35 L28 50 L38 65" fill="none" stroke={angle} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M45 65 L55 35" fill="none" stroke={slash} strokeWidth="5" strokeLinecap="round" />
    <path d="M62 35 L72 50 L62 65" fill="none" stroke={angle} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const Home = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const services = [
    { icon: Globe, key: 'web' },
    { icon: Smartphone, key: 'mobile' },
    { icon: Code, key: 'software' },
    { icon: Palette, key: 'design' },
  ];

  const stats = [
    { value: '1+', label: t('stats.years') },
    { value: '10+', label: t('stats.team') },
    { value: '15+', label: t('stats.technologies') },
    { value: '100%', label: t('stats.satisfaction') },
  ];

  const whyUsItems = [
    { icon: Award, key: 'quality' },
    { icon: Zap, key: 'fast' },
    { icon: Settings, key: 'custom' },
    { icon: HeadphonesIcon, key: 'support' },
  ];

  const technologies = ['React', 'Flutter', 'Node.js', 'Swift', 'Kotlin', 'Vue.js'];

  const testimonials = [
    {
      nameEN: 'Ahmed Al-Thani',
      nameAR: 'أحمد آل ثاني',
      roleEN: 'CEO, TechVentures',
      roleAR: 'مدير تنفيذي، تك فينتشرز',
      quoteEN:
        "Shafrah transformed our business idea into a powerful mobile application. Their team's technical expertise and commitment to quality exceeded our expectations.",
      quoteAR: 'شفرة حوّلت فكرة مشروعنا إلى تطبيق جوال قوي. خبرة فريقهم التقنية والتزامهم بالجودة فاق توقعاتنا.',
    },
    {
      nameEN: 'Sara Al-Mansouri',
      nameAR: 'سارة المنصوري',
      roleEN: 'Marketing Director, QatarShop',
      roleAR: 'مديرة تسويق، قطر شوب',
      quoteEN:
        'Working with Shafrah was a game-changer. They delivered our e-commerce platform on time with exceptional design and performance.',
      quoteAR: 'العمل مع شفرة كان نقلة نوعية. سلّموا منصة التجارة الإلكترونية في الوقت المحدد بتصميم وأداء استثنائي.',
    },
    {
      nameEN: 'Mohammed Al-Kuwari',
      nameAR: 'محمد الكواري',
      roleEN: 'Founder, Daleel App',
      roleAR: 'مؤسس، تطبيق دليل',
      quoteEN:
        'From concept to launch, Shafrah guided us through every step. Their attention to detail and user experience expertise made our app stand out.',
      quoteAR: 'من الفكرة إلى الإطلاق، شفرة رافقتنا في كل خطوة. اهتمامهم بالتفاصيل وخبرتهم في تجربة المستخدم جعلت تطبيقنا يتميز.',
    },
  ];

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr' }}>
      {/* ============ HERO ============ */}
      <section style={{ position: 'relative', background: 'var(--bg)', overflow: 'hidden' }}>
        {/* Subtle dot-grid accent — the single allowed flourish */}
        <div
          className="dot-grid"
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '90px',
            insetInlineEnd: '-40px',
            width: '320px',
            height: '320px',
            opacity: 0.7,
            maskImage: 'radial-gradient(circle at center, black, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        {/* Soft brand wash */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-200px',
            insetInlineStart: '-160px',
            width: '560px',
            height: '560px',
            background: 'radial-gradient(circle, rgba(26, 106, 154, 0.07) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container-custom" style={{ position: 'relative', zIndex: 5 }}>
          <div className="hero-grid">
            {/* ---- Text column ---- */}
            <motion.div variants={stagger} initial="hidden" animate="show">
              {/* Badge */}
              <motion.div
                variants={fadeUp}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '7px 16px',
                  background: 'var(--bg-soft)',
                  border: '1px solid var(--border)',
                  borderRadius: '999px',
                  marginBottom: '26px',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)' }}
                />
                <span style={{ color: 'var(--ink-soft)', fontSize: '0.85rem', fontWeight: 600 }}>
                  {t('hero.badge')}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1 variants={fadeUp} className="heading-1" style={{ marginBottom: '20px', maxWidth: '15ch' }}>
                {t('hero.titlePre')}{' '}
                <span style={{ color: 'var(--primary)' }}>{t('hero.titleAccent')}</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                style={{
                  fontSize: 'clamp(1.02rem, 1.5vw, 1.16rem)',
                  color: 'var(--muted)',
                  lineHeight: 1.75,
                  marginBottom: '34px',
                  maxWidth: '520px',
                }}
              >
                {t('hero.subheadline')}
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '40px' }}>
                <Link to="/contact" className="btn btn-primary">
                  {t('hero.cta1')}
                  <Arrow size={18} aria-hidden="true" />
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  {t('hero.cta2')}
                </Link>
              </motion.div>

              {/* Technologies */}
              <motion.div variants={fadeUp}>
                <p
                  style={{
                    color: 'var(--muted)',
                    fontSize: '0.72rem',
                    textTransform: isRTL ? 'none' : 'uppercase',
                    letterSpacing: isRTL ? '0' : '0.14em',
                    fontWeight: 600,
                    marginBottom: '14px',
                  }}
                >
                  {t('hero.techLabel')}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: '6px 14px',
                        background: 'white',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        color: 'var(--ink-soft)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* ---- Modern product mockup ---- */}
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              aria-hidden="true"
            >
              <div style={{ position: 'relative', width: '100%', maxWidth: '440px' }}>
                {/* App window */}
                <div
                  style={{
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: '18px',
                    boxShadow: 'var(--shadow-lift)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Window title bar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '14px 18px',
                      borderBottom: '1px solid var(--border)',
                      background: 'var(--bg-soft)',
                    }}
                  >
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#e4584e' }} />
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f5a623' }} />
                    <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#2bb673' }} />
                    <span
                      style={{
                        marginInlineStart: 'auto',
                        fontSize: '0.74rem',
                        color: 'var(--muted)',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '0.02em',
                      }}
                    >
                      shafrah.qa
                    </span>
                  </div>

                  {/* Window body */}
                  <div style={{ padding: '22px' }}>
                    {/* Brand row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                      <ShafrahMark size={38} />
                      <div style={{ flex: 1 }}>
                        <div style={{ height: '9px', width: '46%', borderRadius: '5px', background: 'var(--ink-soft)', opacity: 0.85, marginBottom: '7px' }} />
                        <div style={{ height: '7px', width: '64%', borderRadius: '5px', background: 'var(--border)' }} />
                      </div>
                    </div>

                    {/* Metric tiles */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '18px' }}>
                      {[
                        { v: '100%', c: 'var(--primary)', bg: 'rgba(26, 106, 154, 0.08)' },
                        { v: '15+', c: 'var(--accent-dark)', bg: 'rgba(245, 166, 35, 0.12)' },
                      ].map((m, i) => (
                        <div key={i} style={{ padding: '14px', borderRadius: '12px', background: m.bg }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: m.c, lineHeight: 1 }}>
                            {m.v}
                          </div>
                          <div style={{ height: '6px', width: '70%', borderRadius: '4px', background: m.c, opacity: 0.25, marginTop: '9px' }} />
                        </div>
                      ))}
                    </div>

                    {/* Bar chart */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '9px',
                        height: '86px',
                        padding: '14px',
                        borderRadius: '12px',
                        background: 'var(--bg-soft)',
                      }}
                    >
                      {[40, 62, 48, 78, 56, 92, 70].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.7, delay: 0.5 + i * 0.07, ease: 'easeOut' }}
                          style={{
                            flex: 1,
                            borderRadius: '4px 4px 0 0',
                            background: i === 5 ? 'var(--accent)' : 'var(--primary)',
                            opacity: i === 5 ? 1 : 0.55,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating chip — top */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    top: '54px',
                    insetInlineStart: '-26px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '11px 16px',
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '8px',
                      background: 'rgba(43, 182, 115, 0.14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={16} color="#2bb673" />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)' }}>100%</span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--muted)', fontWeight: 600 }}>{t('stats.satisfaction')}</span>
                  </span>
                </motion.div>

                {/* Floating chip — bottom */}
                <motion.div
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  style={{
                    position: 'absolute',
                    bottom: '34px',
                    insetInlineEnd: '-22px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '11px 16px',
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '8px',
                      background: 'rgba(26, 106, 154, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Code size={16} color="var(--primary)" />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--ink)' }}>10+</span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--muted)', fontWeight: 600 }}>{t('stats.team')}</span>
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', textAlign: isRTL ? 'right' : 'left' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '14px' }}>{t('services.subtitle')}</span>
            <h2 className="heading-2" style={{ marginBottom: '16px' }}>
              {t('services.title')}
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>{t('services.intro')}</p>
          </motion.div>

          <motion.div
            className="grid-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {services.map((service, index) => {
              const gold = index % 2 === 1;
              return (
                <motion.div
                  key={service.key}
                  variants={fadeUp}
                  className="card"
                  style={{ textAlign: isRTL ? 'right' : 'left' }}
                >
                  <div
                    className="icon-box"
                    style={{
                      margin: 0,
                      marginBottom: '20px',
                      backgroundColor: gold ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                    }}
                  >
                    <service.icon color={gold ? '#d9901a' : '#1a6a9a'} size={26} aria-hidden="true" />
                  </div>
                  <h3 className="heading-3" style={{ marginBottom: '10px' }}>
                    {t(`services.${service.key}.title`)}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {t(`services.${service.key}.short`)}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link
              to="/services"
              style={{
                color: 'var(--primary)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
              }}
            >
              {t('hero.cta2')}
              <Arrow size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section style={{ background: 'var(--primary)', position: 'relative' }}>
        <div className="container-custom" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
          <motion.div
            className="grid-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            style={{ gap: '32px' }}
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={fadeUp} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.4rem, 5vw, 3.2rem)',
                    fontWeight: 700,
                    color: 'white',
                    lineHeight: 1.05,
                    marginBottom: '8px',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.82)', fontSize: '0.96rem', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CLIENTS / OUR WORK ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', textAlign: 'center' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ maxWidth: '640px', margin: '0 auto 40px' }}
          >
            <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '14px' }}>
              {isRTL ? 'عملاؤنا' : 'Our Clients'}
            </span>
            <h2 className="heading-2" style={{ marginBottom: '14px' }}>
              {isRTL ? 'مواقع أنجزناها لعملائنا' : 'Websites we’ve built for clients'}
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7 }}>
              {isRTL
                ? 'نفخر بثقة عملائنا. إليك بعض المواقع التي صممناها وأطلقناها.'
                : 'Trusted by businesses to design and launch their online presence.'}
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              justifyContent: 'center',
            }}
          >
            {projects
              .filter((p) => p.category === 'web' && p.url)
              .map((client) => (
                <motion.a
                  key={client.id}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    background: 'white',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-xs)',
                    padding: '28px 32px',
                    textDecoration: 'none',
                    minWidth: '240px',
                  }}
                >
                  <img
                    src={client.logo}
                    alt={isRTL ? client.title.ar : client.title.en}
                    loading="lazy"
                    style={{ height: '52px', maxWidth: '200px', objectFit: 'contain' }}
                  />
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontSize: '0.88rem', fontWeight: 600 }}>
                    <Globe size={14} aria-hidden="true" />
                    {isRTL ? 'زيارة الموقع' : 'Visit live site'}
                  </span>
                </motion.a>
              ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ marginTop: '40px' }}
          >
            <Link to="/portfolio" className="btn btn-secondary">
              {isRTL ? 'عرض جميع الأعمال' : 'View all work'}
              <Arrow size={18} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="section" style={{ background: 'var(--bg)', textAlign: isRTL ? 'right' : 'left' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <h2 className="heading-2">{t('whyUs.title')}</h2>
          </motion.div>

          <motion.div
            className="grid-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {whyUsItems.map((item) => (
              <motion.div
                key={item.key}
                variants={fadeUp}
                style={{ textAlign: isRTL ? 'right' : 'left', padding: '4px' }}
              >
                <div
                  className="icon-box"
                  style={{
                    margin: 0,
                    marginBottom: '18px',
                    backgroundColor: 'rgba(26, 106, 154, 0.09)',
                  }}
                >
                  <item.icon color="#1a6a9a" size={26} aria-hidden="true" />
                </div>
                <h3 className="heading-3" style={{ fontSize: '1.18rem', marginBottom: '10px' }}>
                  {t(`whyUs.${item.key}.title`)}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                  {t(`whyUs.${item.key}.description`)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)', textAlign: isRTL ? 'right' : 'left' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <h2 className="heading-2" style={{ marginBottom: '16px' }}>{t('testimonials.title')}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>{t('testimonials.intro')}</p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '24px',
            }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                style={{
                  background: 'white',
                  border: '1px solid var(--border)',
                  borderRadius: '18px',
                  padding: '30px 28px',
                  position: 'relative',
                  boxShadow: 'var(--shadow-xs)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '22px',
                    insetInlineEnd: '24px',
                    opacity: 0.1,
                    transform: isRTL ? 'scaleX(-1)' : 'none',
                  }}
                >
                  <Quote size={40} color="#1a6a9a" />
                </div>

                <div
                  style={{ display: 'flex', gap: '3px', marginBottom: '16px' }}
                  role="img"
                  aria-label={isRTL ? 'تقييم خمس نجوم' : 'Five star rating'}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#f5a623" color="#f5a623" aria-hidden="true" />
                  ))}
                </div>

                <p style={{ color: 'var(--ink-soft)', fontSize: '0.98rem', lineHeight: 1.75, marginBottom: '24px', flexGrow: 1 }}>
                  {isRTL ? `«${testimonial.quoteAR}»` : `“${testimonial.quoteEN}”`}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: 'rgba(26, 106, 154, 0.09)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      color: 'var(--primary)',
                      flexShrink: 0,
                    }}
                  >
                    {(isRTL ? testimonial.nameAR : testimonial.nameEN).charAt(0)}
                  </span>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '2px' }}>
                      {isRTL ? testimonial.nameAR : testimonial.nameEN}
                    </h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.84rem', fontWeight: 500 }}>
                      {isRTL ? testimonial.roleAR : testimonial.roleEN}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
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
            {/* Subtle dot-grid accent inside the panel */}
            <div
              className="dot-grid"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: 0.5,
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
                maskImage: 'radial-gradient(circle at 80% 20%, black, transparent 60%)',
                WebkitMaskImage: 'radial-gradient(circle at 80% 20%, black, transparent 60%)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', maxWidth: '640px', margin: '0 auto' }}>
              <h2 className="heading-2" style={{ color: 'white', marginBottom: '16px' }}>
                {t('contact.title')}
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

      {/* Page-local layout rules */}
      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          align-items: center;
          gap: 56px;
          padding: 88px 0 64px;
        }
        .hero-visual {
          display: none;
        }
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1.05fr 0.95fr;
            padding: 116px 0 88px;
          }
          .hero-visual {
            display: flex;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
