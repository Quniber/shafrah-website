// Per-route SEO metadata + a helper that rewrites a prerendered page's <head>.
//
// Each page needs a UNIQUE title + description and a SELF-referencing canonical,
// otherwise Google treats every subpage as a duplicate of the homepage and may
// drop it from the index. Arabic pages live under a `/ar` prefix so each
// language has its own indexable URL with two-way hreflang.
//
// Shared by scripts/prerender.js (build time) and scripts/sitemap.js.

import { projects } from '../src/data/projects.js';

export const SITE = 'https://shafrah.qa';

// Bare (English) paths that exist in BOTH languages. Each is prerendered at
// `/path` (English) and `/ar/path` (Arabic).
export const CONTENT_ROUTES = [
  '/',
  '/about',
  '/services',
  '/portfolio',
  '/blog',
  '/contact',
  '/start',
  '/refund-policy',
  '/terms',
  '/blog/app-development-qatar-2024',
  '/blog/best-software-company-doha',
  '/blog/web-development-tips-2024',
];

// English-only / standalone routes (no Arabic counterpart).
export const STANDALONE_ROUTES = ['/f8x2k9'];

export const SEO = {
  '/': {
    title: 'Shafrah | شفرة - Software Development Company in Qatar',
    description:
      "Shafrah is Qatar's trusted technology partner. We build custom websites, mobile apps (iOS & Android), and software solutions using React, Flutter, and more.",
    titleAr: 'شفرة | Shafrah - شركة تطوير برمجيات في قطر',
    descriptionAr:
      'شفرة شريكك التقني الموثوق في قطر. نطوّر مواقع ويب وتطبيقات جوال (iOS و Android) وحلول برمجية مخصصة باستخدام React و Flutter وأحدث التقنيات.',
  },
  '/about': {
    title: 'About Shafrah | Software Development Team in Qatar',
    description:
      'Meet Shafrah — a Qatar-based software team building custom websites, mobile apps and software for businesses across Doha and Qatar.',
    titleAr: 'من نحن | فريق تطوير البرمجيات في شفرة قطر',
    descriptionAr:
      'تعرّف على شفرة — فريق تطوير برمجيات في قطر يبني مواقع ويب وتطبيقات جوال وحلولاً برمجية للشركات في الدوحة وجميع أنحاء قطر.',
  },
  '/services': {
    title: 'Services | Web, Mobile App & Software Development in Qatar',
    description:
      "Explore Shafrah's services: custom web development, iOS & Android apps, bespoke software and UI/UX design for businesses in Qatar.",
    titleAr: 'خدماتنا | تطوير المواقع والتطبيقات والبرمجيات في قطر',
    descriptionAr:
      'اكتشف خدمات شفرة: تطوير مواقع ويب مخصصة، تطبيقات iOS و Android، برمجيات مخصصة وتصميم تجربة المستخدم للشركات في قطر.',
  },
  '/portfolio': {
    title: 'Portfolio | Our Software & App Projects in Qatar | Shafrah',
    description:
      "See Shafrah's portfolio of websites, mobile apps and custom software delivered for clients across Qatar and the Gulf.",
    titleAr: 'أعمالنا | مشاريع المواقع والتطبيقات في قطر | شفرة',
    descriptionAr:
      'استعرض أعمال شفرة من مواقع ويب وتطبيقات جوال وبرمجيات مخصصة نفّذناها لعملاء في قطر والخليج.',
  },
  '/blog': {
    title: 'Blog | Software, Web & App Development Insights | Shafrah',
    description:
      'Tips and guides on web development, mobile apps and software in Qatar from the Shafrah team.',
    titleAr: 'المدونة | مقالات عن تطوير البرمجيات والمواقع والتطبيقات | شفرة',
    descriptionAr:
      'نصائح وأدلة حول تطوير المواقع وتطبيقات الجوال والبرمجيات في قطر من فريق شفرة.',
  },
  '/contact': {
    title: 'Contact Shafrah | Software Development Company in Qatar',
    description:
      'Get in touch with Shafrah in Al Rayyan, Doha. Call +974 5000 2048 or email info@shafrah.qa to start your software project in Qatar.',
    titleAr: 'تواصل مع شفرة | شركة تطوير برمجيات في قطر',
    descriptionAr:
      'تواصل مع شفرة في الريان، الدوحة. اتصل على +974 5000 2048 أو راسلنا على info@shafrah.qa لبدء مشروعك البرمجي في قطر.',
  },
  '/start': {
    title: 'Get a Quote | Start Your Project with Shafrah Qatar',
    description:
      'Start your web, mobile or software project with Shafrah. Tell us about your idea and get a free quote for development in Qatar.',
    titleAr: 'احصل على عرض سعر | ابدأ مشروعك مع شفرة قطر',
    descriptionAr:
      'ابدأ مشروع موقعك أو تطبيقك أو نظامك البرمجي مع شفرة. أخبرنا عن فكرتك واحصل على عرض سعر مجاني للتطوير في قطر.',
  },
  '/refund-policy': {
    title: 'Refund Policy | Shafrah',
    description: "Read Shafrah's refund policy for software development services in Qatar.",
    titleAr: 'سياسة الاسترجاع | شفرة',
    descriptionAr: 'اطّلع على سياسة الاسترجاع الخاصة بخدمات تطوير البرمجيات في شفرة قطر.',
  },
  '/terms': {
    title: 'Terms & Conditions | Shafrah',
    description:
      "Read the terms and conditions for using Shafrah's software development services in Qatar.",
    titleAr: 'الشروط والأحكام | شفرة',
    descriptionAr:
      'اطّلع على الشروط والأحكام الخاصة باستخدام خدمات تطوير البرمجيات من شفرة في قطر.',
  },
  '/blog/app-development-qatar-2024': {
    title: 'Mobile App Development in Qatar: Complete Guide 2024 | Shafrah',
    description:
      'Discover everything you need to know about mobile app development in Qatar — from choosing the right technology to finding the best development company.',
    titleAr: 'تطوير التطبيقات في قطر: دليل شامل 2024 | شفرة',
    descriptionAr:
      'اكتشف كل ما تحتاج معرفته عن تطوير التطبيقات في قطر، من اختيار التقنية المناسبة إلى إيجاد أفضل شركة تطوير.',
  },
  '/blog/best-software-company-doha': {
    title: 'How to Choose the Best Software Company in Doha | Shafrah',
    description:
      'A comprehensive guide to finding and selecting the right software development partner for your business in Doha, Qatar.',
    titleAr: 'كيف تختار أفضل شركة برمجة في الدوحة | شفرة',
    descriptionAr:
      'دليل شامل لإيجاد واختيار شريك تطوير البرمجيات المناسب لعملك في الدوحة، قطر.',
  },
  '/blog/web-development-tips-2024': {
    title: '10 Essential Web Development Tips for 2024 | Shafrah',
    description:
      'Master modern web development with these essential tips covering performance, security, SEO and user experience.',
    titleAr: '10 نصائح أساسية لتطوير الويب في 2024 | شفرة',
    descriptionAr:
      'أتقن تطوير الويب الحديث مع هذه النصائح الأساسية التي تغطي الأداء والأمان والسيو وتجربة المستخدم.',
  },
  // Hidden/internal ad landing — keep it out of the search index. No Arabic URL.
  '/f8x2k9': { title: 'Shafrah', description: 'Shafrah.', noindex: true },
};

// Build the public URL for a bare route in a given language.
export const urlFor = (bareRoute, lang) => {
  if (lang === 'ar') return bareRoute === '/' ? `${SITE}/ar` : `${SITE}/ar${bareRoute}`;
  return bareRoute === '/' ? `${SITE}/` : `${SITE}${bareRoute}`;
};

// Split a prerender route into { lang, bare }. '/ar/about' -> { ar, /about }.
const parseRoute = (route) => {
  if (route === '/ar') return { lang: 'ar', bare: '/' };
  if (route.startsWith('/ar/')) return { lang: 'ar', bare: route.slice(3) };
  return { lang: 'en', bare: route };
};

// Escape a string for safe use inside an HTML attribute / text node.
export const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function sub(html, re, replacement, label, route) {
  if (!re.test(html)) {
    console.warn(`  ! SEO: could not find ${label} for ${route}`);
    return html;
  }
  return html.replace(re, replacement);
}

// Short, human breadcrumb labels per route (Google shows these in SERPs).
const ROUTE_NAMES = {
  '/about': { en: 'About', ar: 'من نحن' },
  '/services': { en: 'Services', ar: 'الخدمات' },
  '/portfolio': { en: 'Portfolio', ar: 'أعمالنا' },
  '/blog': { en: 'Blog', ar: 'المدونة' },
  '/contact': { en: 'Contact', ar: 'تواصل معنا' },
  '/start': { en: 'Start Your Project', ar: 'ابدأ مشروعك' },
  '/refund-policy': { en: 'Refund Policy', ar: 'سياسة الاسترجاع' },
  '/terms': { en: 'Terms & Conditions', ar: 'الشروط والأحكام' },
};

// Build route-specific JSON-LD: a BreadcrumbList for every subpage, plus an
// ItemList of the real client projects on the portfolio page. Returned as one
// or more <script type="application/ld+json"> blocks (already escaped-safe —
// values come from our own data, JSON.stringify handles quoting).
function buildStructuredData(bare, lang, canonical) {
  const isAr = lang === 'ar';
  const home = urlFor('/', lang);
  const blocks = [];

  // Breadcrumbs — skip the homepage (it has no trail).
  if (bare !== '/') {
    const items = [{ name: isAr ? 'الرئيسية' : 'Home', url: home }];
    if (bare.startsWith('/blog/')) {
      items.push({ name: isAr ? 'المدونة' : 'Blog', url: urlFor('/blog', lang) });
      const meta = SEO[bare];
      items.push({ name: isAr ? meta?.titleAr : meta?.title, url: canonical });
    } else {
      const n = ROUTE_NAMES[bare];
      items.push({ name: n ? (isAr ? n.ar : n.en) : bare, url: canonical });
    }
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
        item: it.url,
      })),
    });
  }

  // Portfolio — list the live client projects as CreativeWorks Shafrah built.
  if (bare === '/portfolio') {
    const live = projects.filter((p) => p.url);
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: isAr ? 'أعمال شفرة' : 'Shafrah Portfolio',
      url: canonical,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: live.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: isAr ? p.title.ar : p.title.en,
            url: p.url,
            description: isAr ? p.description.ar : p.description.en,
            creator: { '@type': 'Organization', name: 'Shafrah', url: SITE },
          },
        })),
      },
    });
  }

  if (!blocks.length) return '';
  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join('\n');
}

// Rewrite the prerendered HTML <head> with this route's unique, language-correct
// SEO metadata (title, description, canonical, OG/Twitter, hreflang, <html lang>).
export function applySeo(html, route) {
  const { lang, bare } = parseRoute(route);
  const meta = SEO[bare];
  if (!meta) {
    console.warn(`  ! SEO: no entry for ${route}, leaving homepage meta`);
    return html;
  }
  const isAr = lang === 'ar';
  const enUrl = urlFor(bare, 'en');
  const arUrl = urlFor(bare, 'ar');
  const canonical = isAr ? arUrl : enUrl;
  const t = esc(isAr ? meta.titleAr : meta.title);
  const d = esc(isAr ? meta.descriptionAr : meta.description);

  // <html lang/dir> — force it so crawlers see the correct language even if the
  // prerender snapshot was taken before the RTL effect ran.
  html = sub(html, /<html lang="[^"]*" dir="[^"]*">/, `<html lang="${isAr ? 'ar' : 'en'}" dir="${isAr ? 'rtl' : 'ltr'}">`, '<html>', route);

  html = sub(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`, 'title', route);
  html = sub(html, /<meta name="title" content="[^"]*">/, `<meta name="title" content="${t}">`, 'meta title', route);
  html = sub(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${d}">`, 'meta description', route);
  html = sub(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${t}">`, 'og:title', route);
  html = sub(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${d}">`, 'og:description', route);
  html = sub(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${canonical}">`, 'og:url', route);
  html = sub(html, /<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${isAr ? 'ar_QA' : 'en_US'}">`, 'og:locale', route);
  html = sub(html, /<meta property="og:locale:alternate" content="[^"]*">/, `<meta property="og:locale:alternate" content="${isAr ? 'en_US' : 'ar_QA'}">`, 'og:locale:alternate', route);
  html = sub(html, /<meta property="twitter:title" content="[^"]*">/, `<meta property="twitter:title" content="${t}">`, 'twitter:title', route);
  html = sub(html, /<meta property="twitter:description" content="[^"]*">/, `<meta property="twitter:description" content="${d}">`, 'twitter:description', route);
  html = sub(html, /<meta property="twitter:url" content="[^"]*">/, `<meta property="twitter:url" content="${canonical}">`, 'twitter:url', route);
  html = sub(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">`, 'canonical', route);

  // Two-way hreflang: every page points at both language versions + x-default.
  html = sub(html, /<link rel="alternate" hreflang="en" href="[^"]*">/, `<link rel="alternate" hreflang="en" href="${enUrl}">`, 'hreflang en', route);
  html = sub(html, /<link rel="alternate" hreflang="ar" href="[^"]*">/, `<link rel="alternate" hreflang="ar" href="${arUrl}">`, 'hreflang ar', route);
  html = sub(html, /<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${enUrl}">`, 'hreflang x-default', route);

  if (meta.noindex) {
    html = html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, nofollow">');
  }

  // Inject route-specific structured data (breadcrumbs + portfolio item list)
  // just before </head>, unless the page is excluded from the index.
  if (!meta.noindex) {
    const ld = buildStructuredData(bare, lang, canonical);
    if (ld) html = html.replace('</head>', `${ld}\n</head>`);
  }

  return html;
}
