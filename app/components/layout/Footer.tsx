import { useState } from 'react';
import { useTwilight } from '@salla.sa/twilight-theme-engine';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { OlasSizeGuideModal } from '../common/OlasSizeGuideModal';

export function Footer() {
  const { store, theme } = useTwilight();
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const [waOpen, setWaOpen] = useState(false);
  const [waMessage, setWaMessage] = useState('');

  const themeSettings = theme?.settings as
    | {
        footer_logo?: string;
        header_logo?: string;
        header_brand_text?: string;
      }
    | undefined;

  // Editable logo priority: 1) Custom Footer Logo -> 2) Custom Header Logo -> 3) Store Logo -> 4) OLAS Crest
  const footerLogo =
    themeSettings?.footer_logo || themeSettings?.header_logo || store?.logo;

  const brandName =
    themeSettings?.header_brand_text ||
    (store?.name && store.name !== 'ثيم رائد' ? store.name : 'OLAS');

  const handleSendWhatsApp = (customText?: string) => {
    const text =
      customText ||
      waMessage.trim() ||
      (isAr
        ? 'مرحباً أولاس، أود الاستفسار عن المجموعة المتوفرة.'
        : 'Hello OLAS, I would like to inquire about your collection.');
    window.open(
      `https://wa.me/966505561691?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <footer className="bg-[#0E0E10] text-[#F2F1EE] border-t border-[#87ADA1]/30 mt-0">
        {/* Top Brand Values Strip */}
        <div className="border-b border-[#28282E]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-start">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#87ADA1] font-medium">
                {isAr ? 'تصميم سعودي' : 'Saudi Design'}
              </p>
              <p className="text-xs text-[#B7ADA1] mt-1 font-light">
                {isAr ? 'مصممة بعناية في الرياض' : 'Thoughtfully crafted in Riyadh'}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#87ADA1] font-medium">
                {isAr ? 'أقمشة مستدامة' : 'Considered Fabrics'}
              </p>
              <p className="text-xs text-[#B7ADA1] mt-1 font-light">
                {isAr ? 'خامات عالية الجودة ومريحة' : 'Breathable, sculpting performance weaves'}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#87ADA1] font-medium">
                {isAr ? 'شحن سريع' : 'Express Delivery'}
              </p>
              <p className="text-xs text-[#B7ADA1] mt-1 font-light">
                {isAr ? 'توصيل لجميع مدن المملكة' : 'Across Riyadh & all Saudi regions'}
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#87ADA1] font-medium">
                {isAr ? 'دفع آمن ومرن' : 'Flexible Payments'}
              </p>
              <p className="text-xs text-[#B7ADA1] mt-1 font-light">
                {isAr ? 'مدى · أبل باي · تابي · تمارا' : 'Mada · Apple Pay · Tabby · Tamara'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-[#28282E]">
            {/* Brand Identity Column */}
            <div className="lg:col-span-5 space-y-5">
              <a href="/" className="inline-flex items-center gap-3 text-[#F2F1EE] hover:text-[#F2F1EE]">
                {footerLogo ? (
                  <img
                    src={footerLogo}
                    alt={brandName}
                    className={`h-11 w-auto object-contain ${
                      themeSettings?.footer_logo ? '' : 'brightness-0 invert'
                    }`}
                  />
                ) : (
                  <>
                    <svg className="w-8 h-8 text-[#87ADA1]" viewBox="0 0 40 40" fill="none">
                      <path
                        d="M20 5C11.716 5 5 11.716 5 20c0 5.65 3.124 10.57 7.742 13.125 2.45-2.1 5.62-3.125 9.258-2.125 3.638 1 6.808-.025 9.258-2.125C33.49 26.47 35 23.41 35 20c0-8.284-6.716-15-15-15Z"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="font-serif text-3xl tracking-[0.3em] text-[#F2F1EE]">
                      {brandName}
                    </span>
                  </>
                )}
              </a>

              <p className="text-xs uppercase tracking-[0.26em] text-[#87ADA1]">
                {isAr ? 'انسيابية الطبيعة · قوة · توازن' : 'Move Like Nature · Strength · Balance'}
              </p>

              <p className="text-xs text-[#B7ADA1] leading-relaxed max-w-sm font-light">
                {isAr
                  ? 'علامة سعودية تقدم ملابس رياضية ويومية فاخرة تجمع بين البساطة العصرية والراحة المطلقة.'
                  : 'A Saudi luxury activewear and lifestyle house blending architectural minimalism with effortless everyday movement.'}
              </p>

              {store?.settings?.tax?.number && (
                <p className="text-[11px] text-[#7A736D]">
                  {isAr ? 'الرقم الضريبي: ' : 'VAT Registration: '}
                  <span dir="ltr">{store.settings.tax.number}</span>
                </p>
              )}
            </div>

            {/* Shop Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#87ADA1] font-semibold">
                {isAr ? 'التسوق' : 'Shop'}
              </h4>
              <ul className="space-y-3 text-xs text-[#F2F1EE]/80 font-light">
                <li><a href="/products" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'جميع المنتجات' : 'All Collection'}</a></li>
                <li><a href="/products" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'ملابس رياضية' : 'Activewear'}</a></li>
                <li><a href="/products" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'ملابس مريحة' : 'Loungewear'}</a></li>
                <li><a href="/products" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'وصل حديثاً' : 'New Arrivals'}</a></li>
              </ul>
            </div>

            {/* Client Care Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#87ADA1] font-semibold">
                {isAr ? 'خدمة العملاء' : 'Client Care'}
              </h4>
              <ul className="space-y-3 text-xs text-[#F2F1EE]/80 font-light">
                <li><a href="/pages/shipping-returns" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'الشحن والاستبدال' : 'Shipping & Returns'}</a></li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event('olas:size-guide'))}
                    className="text-[#F2F1EE]/80 hover:text-[#87ADA1] font-light text-xs"
                  >
                    {isAr ? 'دليل المقاسات' : 'Size Guide'}
                  </button>
                </li>
                <li><a href="/pages/privacy-policy" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</a></li>
                <li><a href="/pages/contact" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'اتصلي بنا' : 'Contact Us'}</a></li>
              </ul>
            </div>

            {/* The House Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#87ADA1] font-semibold">
                {isAr ? 'الدار والتواصل' : 'The House'}
              </h4>
              <ul className="space-y-3 text-xs text-[#F2F1EE]/80 font-light">
                <li><a href="/pages/about-us" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">{isAr ? 'قصتنا' : 'Our Story'}</a></li>
                <li>
                  <a
                    href="https://instagram.com/olas.sa"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F2F1EE]/80 hover:text-[#87ADA1]"
                    dir="ltr"
                  >
                    Instagram — @olas.sa
                  </a>
                </li>
                <li>
                  <a href="tel:+966505561691" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]" dir="ltr">
                    +966 50 556 1691
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@olas.sa" className="text-[#F2F1EE]/80 hover:text-[#87ADA1]">
                    hello@olas.sa
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Saudi Payment Badges */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#B7ADA1]">
            <p>
              © {new Date().getFullYear()} {brandName}.{' '}
              {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em]">
              <span className="px-2.5 py-1 border border-[#28282E] bg-[#16161A] text-[#F2F1EE]">Mada</span>
              <span className="px-2.5 py-1 border border-[#28282E] bg-[#16161A] text-[#F2F1EE]">Apple Pay</span>
              <span className="px-2.5 py-1 border border-[#28282E] bg-[#16161A] text-[#F2F1EE]">Visa / MC</span>
              <span className="px-2.5 py-1 border border-[#87ADA1]/40 bg-[#16161A] text-[#87ADA1]">Tabby</span>
              <span className="px-2.5 py-1 border border-[#87ADA1]/40 bg-[#16161A] text-[#87ADA1]">Tamara</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Brand-Colored WhatsApp Concierge Widget */}
      <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-3">
        {waOpen && (
          <div className="w-80 sm:w-96 bg-[#F2F1EE] text-[#0E0E10] border border-[#0E0E10]/20 shadow-2xl overflow-hidden">
            {/* Widget Header */}
            <div className="bg-[#0E0E10] text-[#F2F1EE] px-5 py-4 flex items-center justify-between border-b border-[#87ADA1]/40">
              <div>
                <p className="font-serif text-sm tracking-[0.22em]">OLAS CONCIERGE</p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#87ADA1] mt-0.5">
                  {isAr ? 'خدمة العملاء المباشرة' : 'Client Services · Riyadh'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                aria-label="Close Chat"
                className="text-[#B7ADA1] hover:text-[#87ADA1] p-1"
              >
                ✕
              </button>
            </div>

            {/* Widget Body */}
            <div className="p-5 space-y-4">
              <div className="bg-[#EAE6DF] p-3.5 text-xs text-[#0E0E10] leading-relaxed border-s-2 border-[#87ADA1]">
                {isAr
                  ? 'أهلاً بكِ في أولاس. كيف يمكننا مساعدتكِ في اختيار المقاس أو القطعة المناسبة؟'
                  : 'Welcome to OLAS. How may we assist you with sizing, styling, or your order today?'}
              </div>

              {/* Quick Inquiry Chips */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSendWhatsApp(
                      isAr ? 'مرحباً، أود الاستفسار عن دليل المقاسات.' : 'Hello, I need help with sizing.'
                    )
                  }
                  className="text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 bg-[#EAE6DF] hover:bg-[#87ADA1] text-[#0E0E10] border border-[#B7ADA1]/50 transition-colors"
                >
                  {isAr ? 'دليل المقاسات' : 'Size Advice'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSendWhatsApp(
                      isAr ? 'مرحباً، أود الاستفسار عن حالة طلبي.' : 'Hello, I would like to track my order.'
                    )
                  }
                  className="text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 bg-[#EAE6DF] hover:bg-[#87ADA1] text-[#0E0E10] border border-[#B7ADA1]/50 transition-colors"
                >
                  {isAr ? 'تتبع الطلب' : 'Order Status'}
                </button>
              </div>

              {/* Custom Message Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendWhatsApp()}
                  placeholder={isAr ? 'اكتبي رسالتكِ هنا...' : 'Write your message...'}
                  className="flex-1 bg-white border border-[#B7ADA1] px-3 py-2.5 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
                />
                <button
                  type="button"
                  onClick={() => handleSendWhatsApp()}
                  className="bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
                >
                  {isAr ? 'إرسال' : 'Send'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Toggle Trigger */}
        <button
          type="button"
          onClick={() => setWaOpen(!waOpen)}
          aria-label="WhatsApp Concierge"
          className="bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] border border-[#87ADA1]/70 px-5 py-3.5 shadow-2xl flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
          <span>{isAr ? 'خدمة العملاء' : 'Concierge'}</span>
        </button>
      </div>

      {/* Global Interactive Size Guide Modal */}
      <OlasSizeGuideModal />
    </>
  );
}