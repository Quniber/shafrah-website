import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

const RefundPolicy = () => {
  const { isRTL } = useLanguage();

  const sections = isRTL
    ? [
        {
          title: 'نظرة عامة',
          body: 'في شفرة، نلتزم بتقديم خدمات تطوير برمجية عالية الجودة. توضح هذه السياسة الشروط التي تحكم طلبات استرداد المبالغ المدفوعة مقابل خدماتنا.'
        },
        {
          title: 'الدفعات والإيداع المبدئي',
          body: 'تبدأ معظم مشاريعنا بدفعة مقدمة غير مستردة بنسبة 50% لتأمين جدولة العمل وتغطية تكاليف التخطيط والتحليل. هذه الدفعة تضمن التزامنا ببدء العمل وتخصيص الموارد اللازمة.'
        },
        {
          title: 'حالات الاسترداد',
          body: 'يحق للعميل طلب استرداد المبلغ المتبقي (باستثناء الدفعة المقدمة) في حال: لم نبدأ العمل الفعلي على المشروع، أو عجزنا عن تسليم المشروع خلال الإطار الزمني المتفق عليه لأسباب تعود إلينا.'
        },
        {
          title: 'الحالات غير المؤهلة للاسترداد',
          body: 'لا يتم استرداد المبالغ في الحالات التالية: المشاريع المكتملة أو المسلمة جزئياً، التأخير الناتج عن عدم تقديم العميل للمحتوى أو الملاحظات في الوقت المناسب، أو تغييرات نطاق العمل بعد الموافقة على خطة المشروع.'
        },
        {
          title: 'آلية طلب الاسترداد',
          body: 'لطلب استرداد، يرجى التواصل معنا عبر البريد الإلكتروني info@shafrah.qa خلال 14 يوماً من تاريخ نشوء الطلب. سيتم مراجعة كل طلب على حدة والرد خلال 7 أيام عمل.'
        },
        {
          title: 'معالجة المدفوعات',
          body: 'في حال الموافقة على طلب الاسترداد، ستتم معالجة المبلغ عبر نفس وسيلة الدفع الأصلية خلال 14 يوم عمل، وقد تختلف المدة حسب مزود خدمة الدفع.'
        }
      ]
    : [
        {
          title: 'Overview',
          body: 'At Shafrah, we are committed to delivering high-quality software development services. This policy outlines the terms governing refund requests for payments made for our services.'
        },
        {
          title: 'Payments & Initial Deposit',
          body: 'Most of our projects begin with a non-refundable deposit of 50% to secure scheduling and cover planning and analysis costs. This deposit confirms our commitment to starting work and allocating the necessary resources.'
        },
        {
          title: 'Eligible Refund Cases',
          body: 'You may request a refund of the remaining balance (excluding the initial deposit) if: we have not started active work on the project, or we fail to deliver the project within the agreed-upon timeframe due to reasons on our side.'
        },
        {
          title: 'Non-Refundable Situations',
          body: 'Refunds are not issued for: completed or partially delivered projects, delays caused by the client not providing content or feedback in a timely manner, or scope changes after a project plan has been approved.'
        },
        {
          title: 'How to Request a Refund',
          body: 'To request a refund, please contact us at info@shafrah.qa within 14 days of the event giving rise to the request. Each request will be reviewed individually and responded to within 7 business days.'
        },
        {
          title: 'Processing of Payments',
          body: 'Approved refunds are processed via the original payment method within 14 business days. The exact timing may vary depending on your payment provider.'
        }
      ];

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* Header band */}
      <section style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', padding: '64px 0 48px' }}>
        <div className="container-custom" style={{ maxWidth: '860px' }}>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow" style={{ marginBottom: '14px', display: 'inline-block' }}>{isRTL ? 'السياسة' : 'Policy'}</span>
            <h1 className="heading-1" style={{ marginBottom: '14px' }}>{isRTL ? 'سياسة الاسترداد' : 'Refund Policy'}</h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.7 }}>
              {isRTL
                ? 'آخر تحديث: أبريل 2026. نرجو قراءة هذه السياسة بعناية قبل التعاقد على أي من خدماتنا.'
                : 'Last updated: April 2026. Please read this policy carefully before engaging our services.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sections */}
      <section style={{ padding: '56px 0 72px' }}>
        <div className="container-custom" style={{ maxWidth: '860px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                style={{ padding: '26px 28px', background: 'white', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)' }}
              >
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700, color: 'var(--ink)', marginBottom: '10px', display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  <span style={{ color: 'var(--primary)', fontVariantNumeric: 'tabular-nums', fontSize: '0.95rem' }}>{String(i + 1).padStart(2, '0')}</span>
                  {section.title}
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.98rem', lineHeight: 1.85, margin: 0 }}>{section.body}</p>
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: '32px', padding: '22px 24px', background: 'rgba(26, 106, 154, 0.06)', border: '1px solid rgba(26, 106, 154, 0.2)', borderRadius: 'var(--radius)', color: 'var(--ink-soft)', fontSize: '0.95rem', lineHeight: 1.8 }}>
            {isRTL ? 'للاستفسارات المتعلقة بهذه السياسة، تواصل معنا عبر ' : 'For questions about this policy, contact us at '}
            <a href="mailto:info@shafrah.qa" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 700 }} dir="ltr">info@shafrah.qa</a>.
          </div>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;
