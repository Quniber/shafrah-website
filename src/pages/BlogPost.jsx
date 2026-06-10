import { useParams, Navigate } from 'react-router-dom';
import { Link } from '../components/common/LangLink';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag, Share2, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { getPostBySlug, blogPosts } from '../data/blogPosts';

const BlogPost = () => {
  const { slug } = useParams();
  const { isRTL, currentLanguage } = useLanguage();

  const post = getPostBySlug(slug);
  if (!post) return <Navigate to="/blog" replace />;

  const categoryNames = {
    mobile: { en: 'Mobile Apps', ar: 'تطبيقات الجوال' },
    web: { en: 'Web Development', ar: 'تطوير الويب' },
    business: { en: 'Business', ar: 'أعمال' },
  };

  const accent = post.category === 'business' ? 'var(--accent-dark)' : 'var(--primary)';
  const accentBg = post.category === 'business' ? 'rgba(245, 166, 35, 0.14)' : 'rgba(26, 106, 154, 0.1)';

  const relatedPosts = blogPosts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 2);

  // Lightweight markdown-ish renderer (light theme)
  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const elements = [];
    let inList = false;
    let listItems = [];

    const closeList = () => {
      if (inList && listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} style={{
            marginBottom: '24px',
            paddingInlineStart: '22px',
            color: 'var(--muted)',
          }}>
            {listItems.map((item, i) => (
              <li key={i} style={{ marginBottom: '8px', lineHeight: 1.8 }}>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    const withBold = (text) => {
      if (typeof text === 'string' && text.includes('**')) {
        const parts = text.split('**');
        return parts.map((part, i) => (i % 2 === 1 ? <strong key={i} style={{ color: 'var(--ink)' }}>{part}</strong> : part));
      }
      return text;
    };

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) { closeList(); return; }

      if (trimmedLine.startsWith('## ')) {
        closeList();
        elements.push(
          <h2 key={index} style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--ink)', marginTop: '44px', marginBottom: '18px', lineHeight: 1.3 }}>
            {trimmedLine.replace('## ', '')}
          </h2>
        );
        return;
      }
      if (trimmedLine.startsWith('### ')) {
        closeList();
        elements.push(
          <h3 key={index} style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--ink)', marginTop: '32px', marginBottom: '14px' }}>
            {trimmedLine.replace('### ', '')}
          </h3>
        );
        return;
      }
      if (trimmedLine.startsWith('#### ')) {
        closeList();
        elements.push(
          <h4 key={index} style={{ fontSize: '1.05rem', fontWeight: 700, color: accent, marginTop: '26px', marginBottom: '10px' }}>
            {trimmedLine.replace('#### ', '')}
          </h4>
        );
        return;
      }
      if (trimmedLine.startsWith('- ')) {
        inList = true;
        listItems.push(withBold(trimmedLine.replace('- ', '')));
        return;
      }
      if (/^\d+\.\s/.test(trimmedLine)) {
        inList = true;
        listItems.push(withBold(trimmedLine.replace(/^\d+\.\s/, '')));
        return;
      }
      if (trimmedLine.startsWith('```')) { closeList(); return; }

      // Paragraph
      closeList();
      let paragraphContent = trimmedLine;
      if (paragraphContent.includes('[') && paragraphContent.includes('](')) {
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        const parts = [];
        let lastIndex = 0;
        let match;
        while ((match = linkRegex.exec(paragraphContent)) !== null) {
          if (match.index > lastIndex) parts.push(paragraphContent.slice(lastIndex, match.index));
          parts.push(
            <Link key={match.index} to={match[2]} style={{ color: 'var(--primary)', textDecoration: 'underline', fontWeight: 600 }}>
              {match[1]}
            </Link>
          );
          lastIndex = match.index + match[0].length;
        }
        if (lastIndex < paragraphContent.length) parts.push(paragraphContent.slice(lastIndex));
        paragraphContent = parts;
      }
      paragraphContent = Array.isArray(paragraphContent)
        ? paragraphContent.map((p) => (typeof p === 'string' ? withBold(p) : p))
        : withBold(paragraphContent);

      elements.push(
        <p key={index} style={{ color: 'var(--muted)', fontSize: '1.06rem', lineHeight: 1.85, marginBottom: '18px' }}>
          {paragraphContent}
        </p>
      );
    });

    closeList();
    return elements;
  };

  const shareUrl = `https://shafrah.qa/blog/${post.slug}`;
  const shareTitle = post.title[currentLanguage];

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* Header band */}
      <section style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', padding: '56px 0 48px' }}>
        <div className="container-custom" style={{ maxWidth: '820px' }}>
          <Link
            to="/blog"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', textDecoration: 'none', marginBottom: '28px', fontSize: '0.92rem', fontWeight: 600 }}
          >
            {isRTL ? <ArrowRight size={16} aria-hidden="true" /> : <ArrowLeft size={16} aria-hidden="true" />}
            {isRTL ? 'العودة للمدونة' : 'Back to Blog'}
          </Link>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <span style={{ padding: '5px 14px', background: accentBg, color: accent, borderRadius: '999px', fontSize: '0.82rem', fontWeight: 600 }}>
                {categoryNames[post.category]?.[currentLanguage] || post.category}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                <Calendar size={15} aria-hidden="true" />
                {new Date(post.date).toLocaleDateString(currentLanguage === 'ar' ? 'ar-QA' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', color: 'var(--muted)' }}>
                <Clock size={15} aria-hidden="true" />
                {post.readTime} {isRTL ? 'دقائق قراءة' : 'min read'}
              </span>
            </div>
            <h1 className="heading-1" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', marginBottom: '18px' }}>
              {post.title[currentLanguage]}
            </h1>
            <p style={{ fontSize: '1.18rem', color: 'var(--muted)', lineHeight: 1.7 }}>
              {post.excerpt[currentLanguage]}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Article body */}
      <section style={{ padding: '56px 0 72px' }}>
        <div className="container-custom" style={{ maxWidth: '820px' }}>
          <article>{renderContent(post.content[currentLanguage])}</article>

          {/* Tags */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '36px', paddingTop: '28px', borderTop: '1px solid var(--border)' }}>
            <Tag size={18} style={{ color: 'var(--muted)' }} aria-hidden="true" />
            {post.tags[currentLanguage].map((tag, index) => (
              <span key={index} style={{ padding: '6px 13px', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '0.84rem', color: 'var(--muted)' }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Share */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '24px', padding: '20px 24px', background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <Share2 size={18} style={{ color: 'var(--muted)' }} aria-hidden="true" />
            <span style={{ color: 'var(--muted)', fontSize: '0.92rem', fontWeight: 600 }}>{isRTL ? 'شارك المقال:' : 'Share this article:'}</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter"
                style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: '9px', color: 'var(--muted)' }}>
                <Twitter size={17} aria-hidden="true" />
              </a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"
                style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: '9px', color: 'var(--muted)' }}>
                <Linkedin size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Related */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: '56px' }}>
              <h2 className="heading-3" style={{ marginBottom: '22px' }}>{isRTL ? 'مقالات ذات صلة' : 'Related Articles'}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {relatedPosts.map((rp) => (
                  <Link key={rp.id} to={`/blog/${rp.slug}`}
                    style={{ display: 'block', background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '22px', textDecoration: 'none', transition: 'border-color 0.2s ease, transform 0.2s ease' }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(26,106,154,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '8px', lineHeight: 1.4 }}>{rp.title[currentLanguage]}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.6 }}>{rp.excerpt[currentLanguage].substring(0, 100)}…</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--deep)', padding: '64px 0' }}>
        <div className="container-custom" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.1rem)', fontWeight: 700, color: 'white', marginBottom: '14px' }}>
            {isRTL ? 'مستعد لبدء مشروعك؟' : 'Ready to Start Your Project?'}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', marginBottom: '28px' }}>
            {isRTL ? 'تواصل معنا اليوم للحصول على استشارة مجانية' : 'Contact us today for a free consultation'}
          </p>
          <Link to="/contact" className="btn btn-accent">{isRTL ? 'تواصل معنا' : 'Contact Us'}</Link>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
