import { Link } from '../components/common/LangLink';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { blogPosts } from '../data/blogPosts';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Blog = () => {
  const { t } = useTranslation();
  const { isRTL, currentLanguage } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const categoryNames = {
    mobile: { en: 'Mobile Apps', ar: 'تطبيقات الجوال' },
    web: { en: 'Web Development', ar: 'تطوير الويب' },
    business: { en: 'Business', ar: 'أعمال' },
  };

  const categoryTone = {
    mobile: { bg: 'rgba(26, 106, 154, 0.1)', text: 'var(--primary)' },
    web: { bg: 'rgba(26, 106, 154, 0.1)', text: 'var(--primary)' },
    business: { bg: 'rgba(245, 166, 35, 0.14)', text: 'var(--accent-dark)' },
  };

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* Hero band */}
      <section style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', padding: '72px 0 56px' }}>
        <div className="container-custom">
          <motion.div initial="hidden" animate="show" variants={fadeUp} style={{ maxWidth: '720px' }}>
            <span className="eyebrow" style={{ marginBottom: '14px', display: 'inline-block' }}>{t('blog.subtitle')}</span>
            <h1 className="heading-1" style={{ marginBottom: '18px' }}>{t('blog.title')}</h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.12rem', lineHeight: 1.7 }}>{t('blog.intro')}</p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="section">
        <div className="container-custom">
          {blogPosts.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '1.1rem' }}>{t('blog.comingSoon')}</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '28px' }}>
              {blogPosts.map((post, i) => {
                const tone = categoryTone[post.category] || categoryTone.business;
                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        background: 'white',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        textDecoration: 'none',
                        boxShadow: 'var(--shadow-xs)',
                        transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease',
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = 'var(--shadow-lift)';
                        e.currentTarget.style.borderColor = 'rgba(26, 106, 154, 0.28)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
                        e.currentTarget.style.borderColor = 'var(--border)';
                      }}
                    >
                      {/* Thumbnail */}
                      <div style={{
                        height: '170px',
                        background: 'linear-gradient(135deg, #eef4f8 0%, #e3edf3 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                      }}>
                        <img
                          src={post.image}
                          alt=""
                          loading="lazy"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <span style={{
                          position: 'absolute',
                          top: '14px',
                          insetInlineStart: '14px',
                          padding: '5px 12px',
                          background: tone.bg,
                          color: tone.text,
                          borderRadius: '999px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}>
                          {categoryNames[post.category]?.[currentLanguage] || post.category}
                        </span>
                      </div>

                      {/* Body */}
                      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '16px',
                          marginBottom: '14px',
                          color: 'var(--muted)',
                          fontSize: '0.82rem',
                        }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <Calendar size={14} aria-hidden="true" />
                            {new Date(post.date).toLocaleDateString(currentLanguage === 'ar' ? 'ar-QA' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <Clock size={14} aria-hidden="true" />
                            {post.readTime} {isRTL ? 'دقائق' : 'min'}
                          </span>
                        </div>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.4, marginBottom: '10px' }}>
                          {post.title[currentLanguage]}
                        </h2>
                        <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '18px', flexGrow: 1 }}>
                          {post.excerpt[currentLanguage]}
                        </p>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '7px',
                          color: 'var(--primary)',
                          fontWeight: 600,
                          fontSize: '0.92rem',
                          marginTop: 'auto',
                        }}>
                          {isRTL ? 'اقرأ المزيد' : 'Read more'}
                          <Arrow size={16} aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
