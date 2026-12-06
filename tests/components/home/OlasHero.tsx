import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasHeroProps {
  component?: {
    hero_image?: string;
    secondary_image?: string;
    eyebrow_en?: string;
    eyebrow_ar?: string;
    title_en?: string;
    title_ar?: string;
    subtitle_en?: string;
    subtitle_ar?: string;
    primary_cta_en?: string;
    primary_cta_ar?: string;
    primary_cta_url?: string;
    secondary_cta_en?: string;
    secondary_cta_ar?: string;
    secondary_cta_url?: string;
    badge_en?: string;
    badge_ar?: string;
  };
}

export function OlasHero({ component }: OlasHeroProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const mainImage =
    component?.hero_image ||
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85';

  const detailImage =
    component?.secondary_image ||
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85';

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] overflow-hidden -mt-px">
      {/* Main Editorial Hero Split Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-8 pb-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left / Start Column: Typography, Brand Story Hook & Conversion CTAs */}
          <div className="lg:col-span-6 space-y-7 order-2 lg:order-1">
            {/* Eyebrow Tag with Sky-Slate (#87ADA1) Accent Dot */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EAE6DF] border border-[#B7ADA1]/50">
              <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-[#0E0E10]">
                {isAr
                  ? component?.eyebrow_ar || 'مجموعة 2026 · الرياض، السعودية'
                  : component?.eyebrow_en || 'Collection 2026 · Riyadh, Saudi Arabia'}
              </span>
            </div>

            {/* Luxury Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl xl:text-[68px] font-normal tracking-tight leading-[1.04] text-[#0E0E10]">
              {isAr ? (
                component?.title_ar || (
                  <>
                    انسيابية <span className="italic text-[#7A736D]">الطبيعة</span>،
                    <br />
                    صُممت لحركتكِ.
                  </>
                )
              ) : (
                component?.title_en || (
                  <>
                    MOVE LIKE <span className="italic text-[#7A736D]">NATURE</span>,
                    <br />
                    CRAFTED FOR POISE.
                  </>
                )
              )}
            </h1>

            {/* Value Proposition Copy */}
            <p className="text-sm sm:text-base text-[#28282E]/85 font-light leading-relaxed max-w-xl">
              {isAr
                ? component?.subtitle_ar ||
                  'ملابس رياضية ويومية فاخرة بقصّات انسيابية وأقمشة ناعمة تمنحكِ الثقة والراحة المطلقة في كل لحظة.'
                : component?.subtitle_en ||
                  'Architectural luxury activewear and everyday essentials cut from sculpting, breathable fabrics for effortless movement.'}
            </p>

            {/* Primary & Secondary Conversion Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href={component?.primary_cta_url || '/products'}
                className="inline-flex items-center justify-center gap-3 bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 shadow-sm"
              >
                <span>
                  {isAr
                    ? component?.primary_cta_ar || 'تسوقي المجموعة'
                    : component?.primary_cta_en || 'Shop Collection'}
                </span>
                <span aria-hidden="true">{isAr ? '←' : '→'}</span>
              </a>

              <a
                href={component?.secondary_cta_url || '/products'}
                className="inline-flex items-center justify-center bg-transparent hover:bg-[#EAE6DF] text-[#0E0E10] border border-[#0E0E10]/40 hover:border-[#0E0E10] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
              >
                {isAr
                  ? component?.secondary_cta_ar || 'اكتشفي القطع الجديدة'
                  : component?.secondary_cta_en || 'Explore New Arrivals'}
              </a>
            </div>

            {/* Conversion Trust & Payment Micro-Bar */}
            <div className="pt-6 border-t border-[#B7ADA1]/40 grid grid-cols-3 gap-4">
              <div>
                <p className="font-serif text-lg sm:text-xl text-[#0E0E10]">
                  {isAr ? 'خامات فاخرة' : 'Sculpting Fit'}
                </p>
                <p className="text-[11px] text-[#7A736D] mt-0.5">
                  {isAr ? 'نعومة ومرونة عالية' : 'Second-skin comfort'}
                </p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl text-[#0E0E10]">
                  {isAr ? 'شحن سريع' : 'Fast KSA Delivery'}
                </p>
                <p className="text-[11px] text-[#7A736D] mt-0.5">
                  {isAr ? 'لكافة مناطق المملكة' : '2–4 business days'}
                </p>
              </div>
              <div>
                <p className="font-serif text-lg sm:text-xl text-[#0E0E10]">
                  {isAr ? 'تقسيط ميسر' : 'Tabby & Tamara'}
                </p>
                <p className="text-[11px] text-[#7A736D] mt-0.5">
                  {isAr ? 'على 4 دفعات بدون فوائد' : '4 interest-free payments'}
                </p>
              </div>
            </div>
          </div>

          {/* Right / End Column: Editorial Visual Showcase */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            {/* Main Portrait Frame */}
            <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full bg-[#EAE6DF] border border-[#B7ADA1]/40 overflow-hidden shadow-[0_20px_50px_rgba(14,14,16,0.08)]">
              <img
                src={mainImage}
                alt="OLAS Campaign"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/30 via-transparent to-transparent pointer-events-none" />

              {/* Sky-Slate (#87ADA1) Editorial Drop Tag */}
              <div className="absolute top-5 start-5 bg-[#87ADA1] text-[#0E0E10] px-4 py-2 text-[10px] uppercase tracking-[0.22em] font-semibold shadow-md">
                {isAr
                  ? component?.badge_ar || 'إصدار محدود'
                  : component?.badge_en || 'Limited Edition'}
              </div>
            </div>

            {/* Floating Inset Lookbook Card (Desktop & Tablet) */}
            <div className="hidden sm:flex items-center gap-4 bg-[#F2F1EE]/95 backdrop-blur-md border border-[#B7ADA1]/60 p-3.5 shadow-xl max-w-xs absolute -bottom-6 -start-6">
              <img
                src={detailImage}
                alt="OLAS Detail"
                className="w-16 h-20 object-cover bg-[#EAE6DF] shrink-0"
              />
              <div className="space-y-1">
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#87ADA1] font-semibold">
                  {isAr ? 'الأكثر طلباً' : 'Signature Piece'}
                </span>
                <p className="font-serif text-sm text-[#0E0E10] leading-snug">
                  {isAr ? 'طقم الحركة الانسيابي' : 'The Aura Sculpt Set'}
                </p>
                <a
                  href="/products"
                  className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#0E0E10] underline underline-offset-4 hover:text-[#87ADA1]"
                >
                  {isAr ? 'تسوقي الإطلالة' : 'Shop the Look'}
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Brand Pillars Marquee Strip */}
      <div className="border-y border-[#B7ADA1]/40 bg-[#EAE6DF]/70 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-14 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#0E0E10] font-medium">
          <span>{isAr ? 'الانسيابية' : 'Fluidity'}</span>
          <span className="text-[#87ADA1]">●</span>
          <span>{isAr ? 'القوة' : 'Strength'}</span>
          <span className="text-[#87ADA1]">●</span>
          <span>{isAr ? 'التوازن' : 'Balance'}</span>
          <span className="text-[#87ADA1]">●</span>
          <span>{isAr ? 'الحرية' : 'Freedom'}</span>
        </div>
      </div>
    </section>
  );
}