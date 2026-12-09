import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasPageHeroProps {
  data?: {
    banner_image?: string;
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
  };
}

export function OlasPageHero({ data }: OlasPageHeroProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const bgImage =
    data?.banner_image ||
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=85';

  return (
    <section className="w-full bg-[#0E0E10] text-[#F2F1EE] relative overflow-hidden border-b border-[#87ADA1]/40">
      <div className="absolute inset-0 opacity-35">
        <img
          src={bgImage}
          alt="OLAS Editorial"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/60 to-[#0E0E10]/40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#87ADA1] text-[#0E0E10]">
          <span className="text-[10px] uppercase tracking-[0.25em] font-semibold">
            {isAr ? data?.eyebrow_ar || 'دار أولاس · الرياض' : data?.eyebrow_en || 'The House of OLAS · Riyadh'}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F2F1EE] leading-tight">
          {isAr
            ? data?.title_ar || 'فلسفة الحركة الهادئة'
            : data?.title_en || 'The Philosophy of Quiet Motion'}
        </h1>

        <p className="text-xs sm:text-base text-[#EAE6DF]/85 font-light max-w-2xl mx-auto leading-relaxed">
          {isAr
            ? data?.subtitle_ar ||
              'تصاميم سعودية تجمع بين البساطة المعمارية والأقمشة عالية الأداء لترافقكِ في كل لحظة.'
            : data?.subtitle_en ||
              'Saudi-designed activewear and lifestyle essentials balancing architectural minimalism with second-skin comfort.'}
        </p>
      </div>
    </section>
  );
}