import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasNewsletterProps {
  data?: {
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
  };
}

export function OlasNewsletter({ data }: OlasNewsletterProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const [contactInput, setContactInput] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;

    // Trigger Salla native newsletter subscription if available, plus instant confirmation
    const sallaApi = (window as any).salla;
    if (sallaApi?.api?.request && contactInput.includes('@')) {
      sallaApi.api.request('newsletter/subscribe', { email: contactInput.trim() }).catch(() => {});
    }
    setJoined(true);
  };

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] py-16 lg:py-20 border-t border-[#B7ADA1]/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="bg-[#EAE6DF] border border-[#B7ADA1]/60 p-8 sm:p-12 lg:p-16 text-center space-y-6 relative overflow-hidden">
          {/* Top Sky-Slate Accent Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-[#87ADA1]" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F2F1EE] border border-[#B7ADA1]/50">
            <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-[#0E0E10]">
              {isAr ? data?.eyebrow_ar || 'قائمة الإصدارات الخاصة' : data?.eyebrow_en || 'OLAS Private Access'}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0E0E10] leading-tight max-w-2xl mx-auto">
            {isAr
              ? data?.title_ar || 'كوني أول من يصل إلى الإصدارات المحدودة.'
              : data?.title_en || 'First Access to Limited Studio Drops.'}
          </h2>

          <p className="text-xs sm:text-sm text-[#28282E]/80 font-light max-w-xl mx-auto leading-relaxed">
            {isAr
              ? data?.subtitle_ar ||
                'اشتركي للحصول على دعوات مبكرة قبل إطلاق المجموعات الجديدة وأولوية الحجز للقطع المحدودة في الرياض.'
              : data?.subtitle_en ||
                'Join our private Riyadh list for early access to small-batch releases, restock alerts, and studio previews.'}
          </p>

          {joined ? (
            <div className="max-w-md mx-auto bg-[#0E0E10] text-[#F2F1EE] p-5 border border-[#87ADA1] space-y-1">
              <p className="text-xs uppercase tracking-[0.22em] text-[#87ADA1] font-semibold">
                {isAr ? 'تم تسجيلكِ بنجاح' : 'Welcome to OLAS'}
              </p>
              <p className="text-xs text-[#F2F1EE]/90 font-light">
                {isAr
                  ? 'سنرسل لكِ إشعاراً حصرياً فور توفر الإصدار القادم.'
                  : 'You are now on the priority list for our upcoming release.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleJoin} className="max-w-lg mx-auto flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="text"
                required
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder={isAr ? 'أدخلي بريدكِ الإلكتروني أو رقم الواتساب' : 'Enter your email or WhatsApp number'}
                className="flex-1 bg-[#F2F1EE] border border-[#B7ADA1] px-4 py-4 text-xs text-[#0E0E10] focus:outline-none focus:border-[#0E0E10]"
              />
              <button
                type="submit"
                className="bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-colors shrink-0"
              >
                {isAr ? 'انضمي الآن' : 'Join List'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}