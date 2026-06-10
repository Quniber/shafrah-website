import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

const Terms = () => {
  const { isRTL } = useLanguage();

  const sections = isRTL
    ? [
        {
          title: 'قبول الشروط',
          body: 'باستخدامك لموقع شفرة أو التعاقد على أي من خدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء منها، فيُرجى عدم استخدام الموقع أو طلب خدماتنا.'
        },
        {
          title: 'الخدمات المقدمة',
          body: 'نقدم خدمات تطوير المواقع الإلكترونية، وتطبيقات الهاتف، والبرمجيات المخصصة، وتصميم واجهات المستخدم. يتم الاتفاق على نطاق العمل والمخرجات لكل مشروع كتابياً قبل البدء.'
        },
        {
          title: 'الالتزامات المتبادلة',
          body: 'نلتزم بتنفيذ المشاريع وفق أفضل الممارسات الاحترافية وضمن الجداول الزمنية المتفق عليها. يلتزم العميل بتقديم المحتوى والموافقات والملاحظات في المواعيد المطلوبة لضمان سير العمل بسلاسة.'
        },
        {
          title: 'الملكية الفكرية',
          body: 'تنتقل ملكية الكود والتصاميم النهائية للعميل بعد سداد كامل المبلغ المتفق عليه. تحتفظ شفرة بحق عرض المشروع ضمن أعمالها التسويقية ما لم يُطلب خلاف ذلك كتابياً.'
        },
        {
          title: 'الأسعار والفوترة',
          body: 'يتم تحديد الأسعار في عرض سعر منفصل لكل مشروع. ما لم يُذكر خلاف ذلك، تكون الأسعار بالريال القطري ولا تشمل أي رسوم أو ضرائب إضافية قد تفرضها جهات ثالثة.'
        },
        {
          title: 'حدود المسؤولية',
          body: 'لا تتحمل شفرة مسؤولية أي أضرار غير مباشرة أو تبعية تنشأ عن استخدام خدماتنا. تقتصر مسؤوليتنا الكلية على قيمة المبلغ المدفوع فعلياً مقابل الخدمة محل النزاع.'
        },
        {
          title: 'السرية',
          body: 'نلتزم بالحفاظ على سرية جميع معلومات العميل وبياناته. يمكن توقيع اتفاقية عدم إفصاح منفصلة عند الطلب قبل البدء في المشاريع الحساسة.'
        },
        {
          title: 'إنهاء العقد',
          body: 'يحق لأي طرف إنهاء العقد بإشعار كتابي مسبق. في حال الإنهاء، يدفع العميل مقابل العمل المنجز حتى تاريخ الإنهاء، وتطبق شروط سياسة الاسترداد ذات الصلة.'
        },
        {
          title: 'القانون الحاكم',
          body: 'تخضع هذه الشروط وتُفسر وفقاً لقوانين دولة قطر، وتكون محاكم الدوحة هي الجهة المختصة بالنظر في أي نزاع ينشأ عن هذه الشروط أو العقود المبرمة استناداً إليها.'
        }
      ]
    : [
        {
          title: 'Acceptance of Terms',
          body: 'By using the Shafrah website or engaging any of our services, you agree to be bound by these terms and conditions. If you do not agree with any part, please do not use the site or request our services.'
        },
        {
          title: 'Services Provided',
          body: 'We provide web development, mobile application development, custom software, and UI/UX design services. Scope of work and deliverables are agreed upon in writing for each project before work begins.'
        },
        {
          title: 'Mutual Obligations',
          body: 'We commit to executing projects according to professional best practices and within the agreed timelines. The client commits to providing content, approvals, and feedback on time so that work can proceed smoothly.'
        },
        {
          title: 'Intellectual Property',
          body: 'Ownership of final code and designs transfers to the client upon full payment of the agreed amount. Shafrah retains the right to showcase the project in its marketing materials unless otherwise agreed in writing.'
        },
        {
          title: 'Pricing & Billing',
          body: 'Prices are set in a separate quotation for each project. Unless stated otherwise, prices are in Qatari Riyals and do not include any additional fees or taxes that may be imposed by third parties.'
        },
        {
          title: 'Limitation of Liability',
          body: 'Shafrah is not liable for any indirect or consequential damages arising from the use of our services. Our total liability is limited to the amount actually paid for the service in dispute.'
        },
        {
          title: 'Confidentiality',
          body: 'We are committed to maintaining the confidentiality of all client information and data. A separate non-disclosure agreement can be signed on request before starting sensitive projects.'
        },
        {
          title: 'Termination',
          body: 'Either party may terminate the contract with prior written notice. Upon termination, the client pays for work completed up to the termination date, subject to the applicable terms of the refund policy.'
        },
        {
          title: 'Governing Law',
          body: 'These terms are governed by and construed in accordance with the laws of the State of Qatar. The courts of Doha have exclusive jurisdiction over any dispute arising out of these terms or any contracts based on them.'
        }
      ];

  return (
    <div style={{ direction: isRTL ? 'rtl' : 'ltr', textAlign: isRTL ? 'right' : 'left' }}>
      {/* Header band */}
      <section style={{ background: 'var(--bg-soft)', borderBottom: '1px solid var(--border)', padding: '64px 0 48px' }}>
        <div className="container-custom" style={{ maxWidth: '860px' }}>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="eyebrow" style={{ marginBottom: '14px', display: 'inline-block' }}>{isRTL ? 'قانوني' : 'Legal'}</span>
            <h1 className="heading-1" style={{ marginBottom: '14px' }}>{isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}</h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.7 }}>
              {isRTL
                ? 'آخر تحديث: أبريل 2026. تحكم هذه الشروط علاقتك التعاقدية مع شركة شفرة.'
                : 'Last updated: April 2026. These terms govern your contractual relationship with Shafrah.'}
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
                transition={{ duration: 0.45, delay: i * 0.03 }}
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

          <div style={{ marginTop: '32px', padding: '22px 24px', background: 'rgba(245, 166, 35, 0.08)', border: '1px solid rgba(245, 166, 35, 0.25)', borderRadius: 'var(--radius)', color: 'var(--ink-soft)', fontSize: '0.95rem', lineHeight: 1.8 }}>
            {isRTL ? 'لأي استفسار قانوني أو تعاقدي، تواصل معنا عبر ' : 'For any legal or contractual inquiry, contact us at '}
            <a href="mailto:info@shafrah.qa" style={{ color: 'var(--accent-dark)', textDecoration: 'none', fontWeight: 700 }} dir="ltr">info@shafrah.qa</a>.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
