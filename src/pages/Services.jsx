import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '../components/common/LangLink';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, Code, Palette, Search, FileText, PenTool, Settings, TestTube, Rocket, Check, ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const Services = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      q: isRTL ? 'كم يستغرق بناء موقع إلكتروني أو تطبيق؟' : 'How long does it take to build a website or app?',
      a: isRTL
        ? 'يعتمد الجدول الزمني على مدى تعقيد المشروع. عادةً، يستغرق الموقع الإلكتروني من 4 إلى 8 أسابيع، بينما قد يستغرق التطبيق من 8 إلى 16 أسبوعاً. نقدم جدولاً زمنياً مفصلاً بعد مرحلة الاكتشاف.'
        : 'Timelines depend on project complexity. Typically, a website takes 4-8 weeks, while a mobile app may take 8-16 weeks. We provide a detailed timeline after the discovery phase.',
    },
    {
      q: isRTL ? 'ما هي التقنيات التي تستخدمونها؟' : 'What technologies do you use?',
      a: isRTL
        ? 'نستخدم أحدث التقنيات مثل React و Next.js و Flutter و React Native و Node.js و Python. نختار التقنية الأنسب بناءً على متطلبات مشروعك لضمان أفضل أداء وقابلية للتوسع.'
        : 'We use modern technologies like React, Next.js, Flutter, React Native, Node.js, and Python. We choose the best-fit technology based on your project requirements to ensure optimal performance and scalability.',
    },
    {
      q: isRTL ? 'هل تقدمون دعماً فنياً مستمراً بعد الإطلاق؟' : 'Do you provide ongoing support after launch?',
      a: isRTL
        ? 'نعم، نقدم حزم دعم وصيانة مستمرة تشمل مراقبة الأداء وتحديثات الأمان وإصلاح الأخطاء وإضافة ميزات جديدة. نضمن أن يظل مشروعك يعمل بسلاسة وكفاءة.'
        : 'Yes, we offer ongoing support and maintenance packages that include performance monitoring, security updates, bug fixes, and feature additions. We ensure your project stays running smoothly and efficiently.',
    },
    {
      q: isRTL ? 'كم تكلفة المشروع؟' : 'How much does a project cost?',
      a: isRTL
        ? 'تختلف التكلفة حسب نطاق المشروع ومتطلباته. نقدم استشارة مجانية لفهم احتياجاتك وتقديم عرض سعر مفصل وشفاف. نحرص على تقديم قيمة ممتازة مقابل استثمارك.'
        : 'Costs vary based on project scope and requirements. We offer a free consultation to understand your needs and provide a detailed, transparent quote. We focus on delivering excellent value for your investment.',
    },
    {
      q: isRTL ? 'هل تعملون مع الشركات الناشئة؟' : 'Do you work with startups?',
      a: isRTL
        ? 'بالتأكيد! نحب العمل مع الشركات الناشئة ونقدم حلولاً مرنة تناسب ميزانياتها. لدينا خبرة في بناء منتجات MVP وتوسيعها مع نمو الأعمال. نفهم تحديات الشركات الناشئة ونقدم شراكة حقيقية.'
        : 'Absolutely! We love working with startups and offer flexible solutions that fit their budgets. We have experience building MVPs and scaling them as the business grows. We understand startup challenges and provide a true partnership.',
    },
    {
      q: isRTL ? 'هل يمكنكم إعادة تصميم موقع أو تطبيق موجود؟' : 'Can you redesign an existing website or app?',
      a: isRTL
        ? 'نعم، نقدم خدمات إعادة التصميم والتطوير للمواقع والتطبيقات الحالية. نحلل مشروعك الحالي ونقدم توصيات لتحسين تجربة المستخدم والأداء والتصميم مع الحفاظ على ما يعمل بشكل جيد.'
        : 'Yes, we offer redesign and redevelopment services for existing websites and apps. We analyze your current project and provide recommendations to improve UX, performance, and design while preserving what works well.',
    },
  ];

  const services = [
    { icon: Globe, key: 'web' },
    { icon: Smartphone, key: 'mobile' },
    { icon: Code, key: 'software' },
    { icon: Palette, key: 'design' },
  ];

  const processSteps = [
    { icon: Search, key: 'step1', number: '01' },
    { icon: FileText, key: 'step2', number: '02' },
    { icon: PenTool, key: 'step3', number: '03' },
    { icon: Settings, key: 'step4', number: '04' },
    { icon: TestTube, key: 'step5', number: '05' },
    { icon: Rocket, key: 'step6', number: '06' },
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
              {t('services.subtitle')}
            </motion.span>
            <motion.h1 variants={fadeUp} className="heading-1" style={{ marginBottom: '20px' }}>
              {t('services.title')}
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontSize: 'clamp(1.05rem, 1.6vw, 1.25rem)', color: 'var(--muted)', lineHeight: 1.7 }}>
              {t('services.intro')}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ============ SERVICES DETAIL ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom" style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
          {services.map((service, index) => {
            const gold = index % 2 === 1;
            const accent = gold ? '#d9901a' : '#1a6a9a';
            const tint = gold ? 'rgba(245, 166, 35, 0.1)' : 'rgba(26, 106, 154, 0.08)';
            const features = t(`services.${service.key}.features`, { returnObjects: true });
            return (
              <motion.div
                key={service.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55 }}
                className={`service-row service-row-${index % 2}`}
              >
                {/* Visual */}
                <div className={`service-visual service-visual-${index % 2}`}>
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '4 / 3',
                      background: tint,
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      className="dot-grid"
                      aria-hidden="true"
                      style={{ position: 'absolute', inset: 0, opacity: 0.5 }}
                    />
                    <div
                      style={{
                        position: 'relative',
                        width: '108px',
                        height: '108px',
                        borderRadius: '24px',
                        background: 'white',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-soft)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <service.icon size={52} color={accent} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`service-content service-content-${index % 2}`}>
                  <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '14px', color: accent }}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="heading-2" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '16px' }}>
                    {t(`services.${service.key}.title`)}
                  </h2>
                  <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: '26px' }}>
                    {t(`services.${service.key}.description`)}
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }} className="feature-list">
                    {Array.isArray(features) && features.map((feature, idx) => (
                      <li
                        key={idx}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            width: '22px',
                            height: '22px',
                            borderRadius: '7px',
                            background: tint,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                          }}
                        >
                          <Check size={13} color={accent} />
                        </span>
                        <span style={{ color: 'var(--ink-soft)', fontSize: '0.96rem', lineHeight: 1.5 }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <h2 className="heading-2" style={{ marginBottom: '14px' }}>{t('process.title')}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.08rem' }}>
              {isRTL ? 'منهجيتنا المثبتة تضمن تسليم المشاريع بنجاح' : 'Our proven methodology ensures successful project delivery'}
            </p>
          </motion.div>

          <motion.div className="grid-3" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            {processSteps.map((step, index) => {
              const gold = index % 2 === 1;
              const accent = gold ? '#d9901a' : '#1a6a9a';
              return (
                <motion.div key={step.key} variants={fadeUp} className="card" style={{ textAlign: isRTL ? 'right' : 'left', position: 'relative' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: '20px',
                      insetInlineEnd: '24px',
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.4rem',
                      fontWeight: 700,
                      color: 'var(--border)',
                      lineHeight: 1,
                    }}
                  >
                    {step.number}
                  </span>
                  <div
                    className="icon-box"
                    style={{
                      margin: 0,
                      marginBottom: '18px',
                      backgroundColor: gold ? 'rgba(245, 166, 35, 0.12)' : 'rgba(26, 106, 154, 0.09)',
                    }}
                  >
                    <step.icon size={24} color={accent} aria-hidden="true" />
                  </div>
                  <h3 className="heading-3" style={{ fontSize: '1.18rem', marginBottom: '10px' }}>
                    {t(`process.${step.key}.title`)}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {t(`process.${step.key}.description`)}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header"
          >
            <span className="eyebrow" style={{ display: 'inline-block', marginBottom: '14px' }}>{isRTL ? 'أسئلة شائعة' : 'FAQ'}</span>
            <h2 className="heading-2">{isRTL ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</h2>
          </motion.div>

          <div style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, index) => {
              const open = openFAQ === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  style={{
                    background: 'white',
                    border: open ? '1px solid rgba(26, 106, 154, 0.4)' : '1px solid var(--border)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: open ? 'var(--shadow-soft)' : 'none',
                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                  }}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={open}
                    style={{
                      width: '100%',
                      padding: '22px 26px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: isRTL ? 'right' : 'left',
                    }}
                  >
                    <span style={{ color: open ? 'var(--primary)' : 'var(--ink)', fontSize: '1.02rem', fontWeight: 600, lineHeight: 1.5, fontFamily: 'var(--font-display)' }}>
                      {faq.q}
                    </span>
                    <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} style={{ flexShrink: 0, display: 'flex' }}>
                      <ChevronDown size={20} color={open ? '#1a6a9a' : '#586573'} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p style={{ padding: '0 26px 22px', color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.8, margin: 0, textAlign: isRTL ? 'right' : 'left' }}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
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
                {isRTL ? 'هل أنت مستعد لبدء مشروعك؟' : 'Ready to start your project?'}
              </h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.72)', marginBottom: '32px', fontSize: '1.06rem', lineHeight: 1.7 }}>
                {isRTL ? 'دعنا نناقش كيف يمكننا تحويل رؤيتك إلى واقع.' : "Let's discuss how we can help bring your vision to life."}
              </p>
              <Link to="/contact" className="btn btn-accent">
                {isRTL ? 'تواصل معنا' : 'Get in Touch'}
                <Arrow size={18} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .service-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
          align-items: center;
        }
        .service-visual { order: 1; }
        .service-content { order: 2; }
        .feature-list {
          grid-template-columns: 1fr;
        }
        @media (min-width: 640px) {
          .feature-list {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (min-width: 1024px) {
          .service-row {
            grid-template-columns: 1fr 1fr;
            gap: 64px;
          }
          .service-row-1 .service-visual { order: 2; }
          .service-row-1 .service-content { order: 1; }
        }
      `}</style>
    </div>
  );
};

export default Services;
