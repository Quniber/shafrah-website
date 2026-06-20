export const projects = [
  {
    id: 'solio',
    category: 'web',
    logo: '/clients/solio-logo.jpg',
    logoBg: 'light',
    url: 'https://soliofashion.com/',
    title: {
      en: 'SOLIO — Crafted in Qatar',
      ar: 'سوليو — صُنع في قطر'
    },
    description: {
      en: 'A bilingual clothing e-commerce store and admin panel for SOLIO, a Doha fashion label. Customers browse collections, pick sizes & colours, and check out for pickup or delivery, while admins manage products, stock, and orders.',
      ar: 'متجر أزياء إلكتروني ثنائي اللغة مع لوحة تحكم لعلامة سوليو في الدوحة. يتصفح العملاء المجموعات ويختارون المقاسات والألوان ويكملون الطلب للاستلام أو التوصيل، بينما يدير المشرفون المنتجات والمخزون والطلبات.'
    },
    features: {
      en: [
        'Browse collections by category with product pages',
        'Size & colour selection with per-variant stock',
        'Cart & checkout (pickup or delivery) with order tracking',
        'Admin panel: products, categories, orders & customers',
        'Qatar courier (LogesTechs) delivery integration',
        'Bilingual interface with full RTL (Arabic & English)'
      ],
      ar: [
        'تصفح المجموعات حسب الفئة مع صفحات المنتجات',
        'اختيار المقاس واللون مع مخزون لكل متغير',
        'سلة وإتمام الطلب (استلام أو توصيل) مع تتبع الطلب',
        'لوحة تحكم: المنتجات والفئات والطلبات والعملاء',
        'تكامل مع شركة التوصيل القطرية (LogesTechs)',
        'واجهة ثنائية اللغة مع دعم RTL كامل (عربي وإنجليزي)'
      ]
    },
    platforms: ['Web'],
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Express', 'Prisma', 'PostgreSQL'],
    status: { en: 'Live', ar: 'مباشر' },
    color: '#4A1F1F'
  },
  {
    id: 'shafrah-bakery',
    category: 'web',
    logo: '/clients/baking-logo.png',
    logoBg: 'light',
    url: 'https://baking.qa',
    title: {
      en: 'Baking',
      ar: 'بيكنق'
    },
    description: {
      en: 'A complete online ordering platform for Baking, a boutique bakery in Doha specializing in fresh cookies and pastries. The storefront presents a rotating menu with daily-limited quantities, lets customers order for pickup or delivery anywhere in Qatar, and is paired with a full admin panel to manage the menu, daily stock, and orders in real time.',
      ar: 'منصة طلب إلكتروني متكاملة لمخبز "بيكنق" في الدوحة، المتخصص في الكوكيز والمعجنات الطازجة. يعرض المتجر قائمة متجددة بكميات يومية محدودة، ويتيح للعملاء الطلب للاستلام أو التوصيل في جميع أنحاء قطر، مع لوحة تحكم كاملة لإدارة القائمة والمخزون اليومي والطلبات لحظياً.'
    },
    features: {
      en: [
        'Rotating menu of cookies & pastries with daily stock limits',
        'Cart & checkout for pickup or delivery across Qatar',
        'Live order tracking for customers',
        'Bilingual storefront (Arabic & English) with full RTL',
        'Admin panel: menu, pricing, daily quantities & orders board',
        'Configurable store settings, delivery zones & opening hours'
      ],
      ar: [
        'قائمة متجددة من الكوكيز والمعجنات بكميات يومية محدودة',
        'سلة وإتمام الطلب للاستلام أو التوصيل في كل قطر',
        'تتبع مباشر للطلبات من قبل العملاء',
        'متجر ثنائي اللغة (عربي وإنجليزي) مع دعم RTL كامل',
        'لوحة تحكم: القائمة والأسعار والكميات اليومية ولوحة الطلبات',
        'إعدادات متجر قابلة للضبط، مناطق التوصيل وساعات العمل'
      ]
    },
    platforms: ['Web'],
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind', 'Express', 'Prisma', 'PostgreSQL'],
    status: { en: 'Live', ar: 'مباشر' },
    color: '#c98b6b'
  },
  {
    id: 'arkaan-bookstore',
    category: 'web',
    logo: '/clients/arkaan-logo.png',
    logoBg: 'light',
    url: 'https://arkaan.qa',
    title: {
      en: 'Arkaan Bookstore',
      ar: 'مكتبة أركان'
    },
    description: {
      en: 'A full bilingual e-commerce platform for a Doha multi-corner store — books, Islamic products, stationery, and printing. Includes a customer storefront and a complete admin dashboard for products, categories, and orders.',
      ar: 'منصة تجارة إلكترونية ثنائية اللغة لمتجر متعدد الأركان في الدوحة — كتب ومنتجات إسلامية وقرطاسية وطباعة. تتضمن واجهة متجر للعملاء ولوحة تحكم كاملة لإدارة المنتجات والفئات والطلبات.'
    },
    features: {
      en: [
        'Multi-corner storefront (Books, Islamic, Stationery, Printing)',
        'Product variants with per-size & colour stock',
        'Cart & wishlist with guest-to-account sync',
        'Full admin dashboard with sales analytics',
        'Bilingual interface with full RTL (Arabic & English)',
        'Secure JWT auth & optimized responsive images'
      ],
      ar: [
        'متجر متعدد الأركان (كتب، إسلامي، قرطاسية، طباعة)',
        'متغيرات المنتج مع مخزون حسب المقاس واللون',
        'سلة وقائمة أمنيات مع مزامنة الزائر بالحساب',
        'لوحة تحكم كاملة مع تحليلات المبيعات',
        'واجهة ثنائية اللغة مع دعم RTL كامل (عربي وإنجليزي)',
        'مصادقة JWT آمنة وصور متجاوبة محسّنة'
      ]
    },
    platforms: ['Web'],
    technologies: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    status: { en: 'Live', ar: 'مباشر' },
    color: '#1f5f4b'
  },
  {
    id: 'alkubaisi-medical',
    category: 'web',
    logo: '/clients/alkubaisi-logo.png',
    logoBg: 'light',
    url: 'https://alkubaisimedical.com/en/',
    title: {
      en: 'Dr. Shaikha AlKubaisi Medical Center',
      ar: 'مركز د. شيخة الكبيسي الطبي'
    },
    description: {
      en: 'A bilingual website for a premium Doha medical center specializing in dermatology & cosmetics, dentistry, and neurosurgery. Showcases services, specialist doctors, and integrated WhatsApp appointment booking.',
      ar: 'موقع ثنائي اللغة لمركز طبي راقٍ في الدوحة متخصص في الجلدية والتجميل وطب الأسنان وجراحة الأعصاب. يعرض الخدمات والأطباء المختصين مع حجز المواعيد عبر واتساب.'
    },
    features: {
      en: [
        'Fully bilingual interface (Arabic & English)',
        'Service pages for dermatology, dentistry & neurosurgery',
        'Specialist doctor profiles',
        'WhatsApp-integrated appointment booking',
        'Responsive, mobile-first design',
        'SEO-optimized for local search'
      ],
      ar: [
        'واجهة ثنائية اللغة بالكامل (عربي وإنجليزي)',
        'صفحات خدمات للجلدية وطب الأسنان وجراحة الأعصاب',
        'ملفات تعريف الأطباء المختصين',
        'حجز المواعيد عبر واتساب',
        'تصميم متجاوب يبدأ من الجوال',
        'تحسين لمحركات البحث المحلية'
      ]
    },
    platforms: ['Web'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'WhatsApp API'],
    status: { en: 'Live', ar: 'مباشر' },
    color: '#0e7c7b'
  },
  {
    id: 'beauty-porter',
    category: 'mobile',
    logo: '/portfolio/beauty-porter/logo.svg',
    title: {
      en: 'Beauty Porter',
      ar: 'بيوتي بورتر'
    },
    description: {
      en: 'A beauty services booking platform that connects customers with salons and beauty professionals. Features real-time availability, online booking, and service management.',
      ar: 'منصة حجز خدمات التجميل تربط العملاء بالصالونات ومحترفي التجميل. تتميز بالتوافر الفوري والحجز الإلكتروني وإدارة الخدمات.'
    },
    features: {
      en: [
        'Browse and book beauty services instantly',
        'Real-time salon availability & scheduling',
        'Service provider profiles with ratings & reviews',
        'Secure online payments',
        'Push notifications for booking reminders',
        'Multi-language support (Arabic & English)'
      ],
      ar: [
        'تصفح واحجز خدمات التجميل فوراً',
        'توافر الصالونات والجدولة بالوقت الحقيقي',
        'ملفات مقدمي الخدمة مع التقييمات والمراجعات',
        'دفع إلكتروني آمن',
        'إشعارات تذكير بالمواعيد',
        'دعم متعدد اللغات (عربي وإنجليزي)'
      ]
    },
    platforms: ['iOS', 'Android'],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Express'],
    status: { en: 'In Development', ar: 'قيد التطوير' },
    color: '#e91e8c'
  },
  {
    id: 'wasel',
    category: 'mobile',
    logo: '/portfolio/wasel/logo.png',
    title: {
      en: 'Wasel',
      ar: 'واصل'
    },
    description: {
      en: 'A ride-hailing and delivery application built for Qatar. Offers multiple ride categories, real-time GPS tracking, bilingual interface, and seamless payment integration.',
      ar: 'تطبيق نقل وتوصيل مصمم لقطر. يوفر فئات ركوب متعددة، تتبع GPS مباشر، واجهة ثنائية اللغة، وتكامل سلس مع أنظمة الدفع.'
    },
    features: {
      en: [
        'Multiple ride categories (Economy, Premium, XL)',
        'Real-time GPS tracking for rides',
        'Rider & Driver companion apps',
        'Ride history & trip details',
        'Bilingual interface (Arabic & English)',
        'Dark mode & theme customization'
      ],
      ar: [
        'فئات ركوب متعددة (اقتصادي، مميز، XL)',
        'تتبع GPS مباشر للرحلات',
        'تطبيقات مصاحبة للراكب والسائق',
        'سجل الرحلات وتفاصيلها',
        'واجهة ثنائية اللغة (عربي وإنجليزي)',
        'الوضع الداكن وتخصيص المظهر'
      ]
    },
    platforms: ['iOS', 'Android'],
    technologies: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'Prisma'],
    status: { en: 'In Development', ar: 'قيد التطوير' },
    color: '#1a1a2e'
  }
];

export const getProjectById = (id) => projects.find(p => p.id === id);
export const getProjectsByCategory = (category) => projects.filter(p => p.category === category);
