import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasFaqPolicyProps {
  data?: {
    title_ar?: string;
    title_en?: string;
  };
}

export function OlasFaqPolicy({ data }: OlasFaqPolicyProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      qAr: 'ما هي مدة التوصيل داخل المملكة العربية السعودية؟',
      qEn: 'What are the delivery timelines across Saudi Arabia?',
      aAr: 'يتم توصيل الطلبات داخل الرياض خلال 24 إلى 48 ساعة، وإلى جميع مدن المملكة خلال 2 إلى 4 أيام عمل عبر شركاء الشحن المعتمدين.',
      aEn: 'Orders within Riyadh arrive within 24–48 hours, and across all other Saudi regions within 2–4 business days.',
    },
    {
      qAr: 'ما هي سياسة الاستبدال والإرجاع في أولاس؟',
      qEn: 'What is the OLAS exchange and return policy?',
      aAr: 'يمكنكِ طلب الاستبدال أو الإرجاع خلال 7 أيام من استلام الطلب بشرط أن تكون القطعة بحالتها الأصلية غير ملبوسة مع كامل البطاقات المرفقة.',
      aEn: 'Exchanges and returns are accepted within 7 days of delivery, provided garments are unworn with original tags attached.',
    },
    {
      qAr: 'كيف أعتني بأقمشة أولاس للحفاظ على نعومتها؟',
      qEn: 'How should I care for my OLAS garments?',
      aAr: 'يُفضل الغسل بماء بارد دورة لطيفة مع ألوان مشابهة وتجفيفها في الظل للحفاظ على مرونة الألياف ونعومتها الفائقة.',
      aEn: 'Machine wash cold on a gentle cycle with similar shades and lay flat or hang dry away from direct heat to preserve fiber elasticity.',
    },
    {
      qAr: 'هل يتوفر الدفع بالتقسيط عبر تابي وتمارا؟',
      qEn: 'Are Tabby and Tamara installment payments available?',
      aAr: 'نعم، نوفر خيارات الدفع المرن عبر تابي وتمارا على 4 دفعات شهرية بدون أي فوائد، بالإضافة إلى مدى وأبل باي.',
      aEn: 'Yes, split your purchase into 4 interest-free payments via Tabby or Tamara, alongside Mada and Apple Pay.',
    },
  ];

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] py-14 lg:py-20 border-t border-[#B7ADA1]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-block px-3.5 py-1 bg-[#EAE6DF] border border-[#B7ADA1]/50 text-[10px] uppercase tracking-[0.25em] text-[#0E0E10] font-medium">
            {isAr ? 'خدمة العملاء والأسئلة الشائعة' : 'Client Care & Policies'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#0E0E10]">
            {isAr ? data?.title_ar || 'كل ما تحتاجين معرفته' : data?.title_en || 'Everything You Need to Know'}
          </h2>
        </div>

        <div className="divide-y divide-[#B7ADA1]/50 border-y border-[#B7ADA1]/50">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 focus:outline-none"
                >
                  <span className="font-serif text-lg sm:text-xl text-[#0E0E10]">
                    {isAr ? item.qAr : item.qEn}
                  </span>
                  <span className="w-7 h-7 shrink-0 flex items-center justify-center bg-[#EAE6DF] text-[#0E0E10] text-sm font-medium">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-xs sm:text-sm text-[#28282E]/85 font-light leading-relaxed">
                    {isAr ? item.aAr : item.aEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}