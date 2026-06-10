import { useState } from 'react';

const sha256 = async (message) => {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

const QATAR_PHONE_REGEX = /^[3567]\d{7}$/;

const SnapchatAds = () => {
  const [formData, setFormData] = useState({
    contactName: '',
    phone: '',
    projectIdea: ''
  });
  const [phoneError, setPhoneError] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasStartedForm, setHasStartedForm] = useState(false);

  const handleFormStart = () => {
    if (!hasStartedForm) {
      setHasStartedForm(true);
      if (window.ttq) {
        window.ttq.track('ClickButton', {
          contents: [{ content_id: 'lead_form_001', content_type: 'product', content_name: 'Lead Form' }],
          value: 0,
          currency: 'QAR'
        });
        window.ttq.track('AddToWishlist', {
          contents: [{ content_id: 'lead_form_001', content_type: 'product', content_name: 'Lead Form' }],
          value: 0,
          currency: 'QAR'
        });
      }
    }
  };

  const validatePhone = (value) => {
    if (!value) return 'رقم الهاتف مطلوب';
    if (!/^\d+$/.test(value)) return 'الرقم يجب أن يحتوي على أرقام فقط';
    if (value.length !== 8) return 'الرقم يجب أن يكون 8 أرقام';
    if (!['3', '5', '6', '7'].includes(value[0])) return 'الرقم يجب أن يبدأ بـ 3 أو 5 أو 6 أو 7';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 8);
      setFormData(prev => ({ ...prev, phone: digitsOnly }));
      if (phoneError) setPhoneError(validatePhone(digitsOnly));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    handleFormStart();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneValidationError = validatePhone(formData.phone);
    if (phoneValidationError) {
      setPhoneError(phoneValidationError);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    if (window.snaptr) {
      window.snaptr('track', 'CUSTOM_EVENT_1', {
        'user_phone_number': formData.phone
      });
    }

    if (window.ttq) {
      const identifyUser = async () => {
        const identifyData = {
          phone_number: await sha256(formData.phone)
        };
        window.ttq.identify(identifyData);
      };
      identifyUser();

      const eventParams = {
        contents: [{ content_id: 'lead_form_001', content_type: 'product', content_name: 'Lead Form' }],
        value: 0,
        currency: 'QAR'
      };

      window.ttq.track('Contact', eventParams);
      window.ttq.track('CompleteRegistration', eventParams);
      window.ttq.track('Lead', eventParams);
      window.ttq.track('SubmitForm', eventParams);
    }

    try {
      const response = await fetch('https://email-api.shafrah.qa/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'info@shafrah.qa',
          subject: `[طلب مشروع] ${formData.contactName}`,
          html: `
            <div dir="rtl" style="font-family: Arial, sans-serif;">
              <h2>طلب مشروع جديد</h2>
              <table style="border-collapse: collapse; width: 100%;">
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>الاسم:</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${formData.contactName}</td></tr>
                <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>الهاتف:</strong></td><td style="padding: 8px; border: 1px solid #ddd;">+974 ${formData.phone}</td></tr>
              </table>
              ${formData.projectIdea ? `<h3>نبذة عن المشروع:</h3><p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${formData.projectIdea}</p>` : ''}
            </div>
          `
        }),
      });

      const data = await response.json();

      if (data.ok) {
        setStatus({ type: 'success', message: 'تم الإرسال بنجاح! سنتواصل معك قريباً' });
        setFormData({ contactName: '', phone: '', projectIdea: '' });
      } else {
        setStatus({ type: 'error', message: 'حدث خطأ. حاول مرة أخرى' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'حدث خطأ. حاول مرة أخرى' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    fontSize: '16px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    outline: 'none',
    boxSizing: 'border-box',
    WebkitAppearance: 'none',
    textAlign: 'right'
  };

  return (
    <div style={{
      background: '#fff',
      minHeight: '100vh',
      direction: 'rtl',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#111', marginBottom: '8px' }}>
            ابدأ مشروعك معنا
          </h1>
          <p style={{ color: '#666', fontSize: '15px' }}>
            املأ النموذج وسنتواصل معك
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '6px' }}>
              الاسم *
            </label>
            <input
              type="text"
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '6px' }}>
              رقم الهاتف *
            </label>
            <div style={{ display: 'flex', gap: '8px', direction: 'ltr' }}>
              <div style={{
                padding: '14px 12px',
                fontSize: '16px',
                background: '#f5f5f5',
                border: '1px solid #ddd',
                borderRadius: '10px',
                color: '#666',
                whiteSpace: 'nowrap'
              }}>
                +974
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                inputMode="numeric"
                pattern="[3567][0-9]{7}"
                maxLength={8}
                placeholder="3xxxxxxx"
                dir="ltr"
                style={{
                  ...inputStyle,
                  textAlign: 'left',
                  borderColor: phoneError ? '#dc3545' : '#ddd'
                }}
                onBlur={() => setPhoneError(validatePhone(formData.phone))}
              />
            </div>
            {phoneError && (
              <p style={{ color: '#dc3545', fontSize: '13px', marginTop: '6px' }}>
                {phoneError}
              </p>
            )}
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '6px' }}>
              نبذة عن المشروع
            </label>
            <textarea
              name="projectIdea"
              value={formData.projectIdea}
              onChange={handleChange}
              rows={4}
              placeholder="اكتب فكرة عن مشروعك أو الموقع أو التطبيق..."
              style={{ ...inputStyle, resize: 'none' }}
            />
          </div>

          {status.message && (
            <div style={{
              padding: '14px 16px',
              borderRadius: '10px',
              marginBottom: '16px',
              background: status.type === 'success' ? '#d4edda' : '#f8d7da',
              color: status.type === 'success' ? '#155724' : '#721c24',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              {status.message}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '16px',
              fontWeight: '600',
              color: '#fff',
              background: '#f5a623',
              border: 'none',
              borderRadius: '10px',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1,
              WebkitAppearance: 'none'
            }}
          >
            {isSubmitting ? 'جاري الإرسال...' : 'إرسال'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SnapchatAds;
