import { motion } from 'framer-motion';
import { Home, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from '../components/common/LangLink';
import { useLanguage } from '../hooks/useLanguage';

const NotFound = () => {
  const { isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div style={{
      direction: isRTL ? 'rtl' : 'ltr',
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--bg-soft)',
    }}>
      {/* Subtle dot-grid flourish */}
      <div
        className="dot-grid"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          maskImage: 'radial-gradient(circle at center, black, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container-custom"
        style={{ position: 'relative', zIndex: 2, maxWidth: '560px', padding: '96px 24px' }}
      >
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(5rem, 18vw, 9rem)',
          fontWeight: 700,
          lineHeight: 1,
          color: 'var(--primary)',
          letterSpacing: '-0.02em',
          marginBottom: '8px',
        }}>
          4<span style={{ color: 'var(--accent)' }}>0</span>4
        </div>

        <h1 className="heading-2" style={{ marginBottom: '14px' }}>
          {isRTL ? 'الصفحة غير موجودة' : 'Page Not Found'}
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '32px' }}>
          {isRTL
            ? 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها. لنعد بك إلى المسار الصحيح.'
            : "Sorry, the page you're looking for doesn't exist or has moved. Let's get you back on track."}
        </p>

        <Link to="/" className="btn btn-primary">
          <Home size={18} aria-hidden="true" />
          {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
          <Arrow size={18} aria-hidden="true" />
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
