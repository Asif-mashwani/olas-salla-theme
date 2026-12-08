import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasContactProps {
  data?: {
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
    whatsapp_number?: string;
    email?: string;
  };
}

export function OlasContactBlock({ data }: OlasContactProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(isAr ? 'استفسار عن المقاسات' : 'Sizing Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const waNumber = (data?.whatsapp_number || '966505561691').replace(/[^0-9]/g, '');
  const contactEmail = data?.email || 'hello@olas.sa';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const formatted = isAr
      ? `طلب تواصل جديد من متجر أولاس:\nالاسم: ${name}\nالجوال: ${phone}\nالموضوع: ${subject}\nالرسالة: ${message}`
      : `New OLAS Store Inquiry:\nName: ${name}\nPhone: ${phone}\nTopic: ${subject}\nMessage: ${message}`;

    window.open(
      `https://wa.me/${waNumber}?text=${encodeURIComponent(formatted)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitted(true);
  };

  return (
    <section id="contact" className="w-full bg-[#F2F1EE] text-[#0E0E10] py-14 lg:py-20 border-t border-[#B7ADA1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Direct Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EAE6DF] border border-[#B7ADA1]/50">
            <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-medium">
              {isAr
                ? data?.eyebrow_ar || 'خدمة العملاء · الرياض'
                : data?.eyebrow_en || 'Client Concierge · Riyadh'}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight">
            {isAr
              ? data?.title_ar || 'نحن هنا لخدمتكِ.'
              : data?.title_en || 'We Are Here to Assist You.'}
          </h2>

          <p className="text-xs sm:text-sm text-[#28282E]/80 font-light leading-relaxed">
            {isAr
              ? data?.subtitle_ar ||
                'للاستفسار عن المقاسات، الطلبات، أو التوصيل داخل المملكة العربية السعودية، تواصلي معنا مباشرة وسنرد عليكِ في أقرب وقت.'
              : data?.subtitle_en ||
                'For personalized sizing advice, order tracking, or styling inquiries across Saudi Arabia, reach out to our team.'}
          </p>

          <div className="space-y-4 pt-4 border-t border-[#B7ADA1]/40 text-xs">
            <div>
              <span className="block uppercase tracking-[0.2em] text-[#7A736D]">
                {isAr ? 'واتساب المباشر' : 'Direct WhatsApp'}
              </span>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className="font-semibold text-sm text-[#0E0E10] hover:text-[#87ADA1] mt-1 inline-block"
              >
                +{waNumber}
              </a>
            </div>

            <div>
              <span className="block uppercase tracking-[0.2em] text-[#7A736D]">
                {isAr ? 'البريد الإلكتروني' : 'Email'}
              </span>
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-sm text-[#0E0E10] hover:text-[#87ADA1] mt-1 inline-block"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>

        {/* Workable Inquiry Form */}
        <div className="lg:col-span-7 bg-[#EAE6DF]/75 border border-[#B7ADA1]/50 p-6 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-[#87ADA1] text-[#0E0E10] flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="font-serif text-2xl text-[#0E0E10]">
                {isAr ? 'تم تجهيز رسالتكِ بنجاح' : 'Your Inquiry Is Ready'}
              </h3>
              <p className="text-xs sm:text-sm text-[#28282E]/80 max-w-md mx-auto">
                {isAr
                  ? 'تم تحويل رسالتكِ إلى واتساب خدمة عملاء أولاس لضمان الرد الفوري.'
                  : 'Your message has been routed to OLAS Client Concierge on WhatsApp for immediate assistance.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-2 bg-[#0E0E10] text-[#F2F1EE] px-6 py-3 text-[11px] uppercase tracking-[0.2em]"
              >
                {isAr ? 'إرسال استفسار آخر' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0E0E10] mb-2">
                    {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? 'اكتبي اسمكِ' : 'Your name'}
                    className="w-full bg-[#F2F1EE] border border-[#B7ADA1] px-4 py-3 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0E0E10] mb-2">
                    {isAr ? 'رقم الجوال' : 'Mobile Number'}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="w-full bg-[#F2F1EE] border border-[#B7ADA1] px-4 py-3 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0E0E10] mb-2">
                  {isAr ? 'موضوع الرسالة' : 'Subject'}
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#F2F1EE] border border-[#B7ADA1] px-4 py-3 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
                >
                  <option value={isAr ? 'استفسار عن المقاسات' : 'Sizing Inquiry'}>
                    {isAr ? 'استفسار عن المقاسات' : 'Sizing Inquiry'}
                  </option>
                  <option value={isAr ? 'متابعة طلب' : 'Order Tracking'}>
                    {isAr ? 'متابعة طلب' : 'Order Tracking'}
                  </option>
                  <option value={isAr ? 'استفسار عام' : 'General Question'}>
                    {isAr ? 'استفسار عام' : 'General Question'}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#0E0E10] mb-2">
                  {isAr ? 'الرسالة *' : 'Message *'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isAr ? 'كيف يمكننا مساعدتكِ؟' : 'How can we help you?'}
                  className="w-full bg-[#F2F1EE] border border-[#B7ADA1] px-4 py-3 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-10 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-colors"
              >
                {isAr ? 'إرسال الرسالة عبر واتساب' : 'Send via WhatsApp Concierge'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}