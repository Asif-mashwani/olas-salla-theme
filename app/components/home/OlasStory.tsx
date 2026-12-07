import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasStoryProps {
  data?: {
    story_image?: string;
    detail_image?: string;
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    body_ar?: string;
    body_en?: string;
    cta_url?: string;
  };
}

export function OlasStory({ data }: OlasStoryProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';
  const [activeTab, setActiveTab] = useState<'fabric' | 'atelier' | 'palette'>('fabric');

  const storyImage =
    data?.story_image ||
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85';

  const detailImage =
    data?.detail_image ||
    'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=700&q=85';

  const craftTabs = {
    fabric: {
      labelAr: 'الأقمشة والمرونة',
      labelEn: 'Sculpting Weaves',
      textAr:
        'نختار أقمشة فائقة النعومة تسمح للبشرة بالتنفس مع دعم مرن يتكيف مع حركة الجسم دون أي قيود أو شفافية.',
      textEn:
        'Engineered with breathable, four-way stretch fibers that sculpt softly while remaining completely opaque and weightless.',
    },
    atelier: {
      labelAr: 'التصميم السعودي',
      labelEn: 'Riyadh Design',
      textAr:
        'كل تفصيلة ودرزة تُصمم بعناية في الرياض لتناسب المرأة العصرية في النادي الرياضي وخلال يومها الكامل.',
      textEn:
        'Every seam and silhouette is drafted in Riyadh to transition seamlessly from studio sessions to elevated daily wear.',
    },
    palette: {
      labelAr: 'فلسفة الألوان',
      labelEn: 'Natural Palette',
      textAr:
        'تتناغم درجات البيج الدافئ، السماوي الهادئ، والأسود العميق لتمنحكِ خزانة ملابس متكاملة وسهلة التنسيق.',
      textEn:
        'Harmonized shades of Alabaster Beige, Sky-Slate, and Deep Onyx allow effortless mixing across every release.',
    },
  };

  return (
    <section className="w-full bg-[#EAE6DF]/80 border-y border-[#B7ADA1]/40 text-[#0E0E10] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Editorial Visual Column */}
        <div className="lg:col-span-6 relative">
          {/* Decorative Sky-Slate Backdrop Accent */}
          <div className="hidden sm:block absolute -top-4 -start-4 w-32 h-32 bg-[#87ADA1]/35 border border-[#87ADA1]/50 -z-0" />

          {/* Main 3:4 Portrait Frame */}
          <div className="relative z-10 aspect-[3/4] w-full bg-[#F2F1EE] border border-[#B7ADA1]/50 overflow-hidden shadow-[0_24px_60px_rgba(14,14,16,0.08)]">
            <img
              src={storyImage}
              alt="About OLAS"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/40 via-transparent to-transparent pointer-events-none" />

            {/* Top Sky-Slate Heritage Stamp */}
            <div className="absolute top-5 start-5 bg-[#87ADA1] text-[#0E0E10] px-4 py-2 text-[10px] uppercase tracking-[0.24em] font-semibold">
              {isAr ? 'صُنع بشغف في السعودية' : 'Crafted in Saudi Arabia'}
            </div>

            {/* Bottom Location Bar */}
            <div className="absolute bottom-5 start-5 bg-[#0E0E10]/90 backdrop-blur-xs text-[#F2F1EE] px-4 py-2 text-[10px] uppercase tracking-[0.24em]">
              {isAr ? 'الرياض · المملكة العربية السعودية' : 'Riyadh · Kingdom of Saudi Arabia'}
            </div>
          </div>

          {/* Floating Secondary Fabric Detail Inset (Tablet & Desktop) */}
          <div className="hidden sm:block w-40 aspect-[3/4] bg-[#F2F1EE] p-2 border border-[#B7ADA1]/60 shadow-2xl absolute -bottom-6 -end-6 z-20">
            <img
              src={detailImage}
              alt="OLAS Texture Detail"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Brand Narrative & Interactive Pillars Column */}
        <div className="lg:col-span-6 space-y-7">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#F2F1EE] border border-[#B7ADA1]/50">
            <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-[#0E0E10]">
              {isAr ? data?.eyebrow_ar || 'عن أولاس' : data?.eyebrow_en || 'The House of OLAS'}
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0E0E10] leading-[1.1]">
            {isAr
              ? data?.title_ar || 'وُلدت من هدوء الطبيعة، وصُنعت لحركتكِ.'
              : data?.title_en || 'Born from quiet nature, made for your motion.'}
          </h2>

          <p className="text-sm sm:text-base text-[#28282E]/85 font-light leading-relaxed">
            {isAr
              ? data?.body_ar ||
                'مصممة في الرياض وتُنتج بكميات مدروسة، كل قطعة من أولاس تُقص من أقمشة ناعمة عالية الجودة بألوان مستوحاة من الصفاء الطبيعي: البيج الدافئ، السماوي الهادئ، والأسود العميق.'
              : data?.body_en ||
                'Designed in Riyadh and produced in considered small runs, every OLAS piece is cut from breathable, sculpting weaves in a palette drawn from serene landscapes: warm alabaster, sky-slate, and deep onyx.'}
          </p>

          {/* Interactive Craftsmanship Tabs */}
          <div className="bg-[#F2F1EE] border border-[#B7ADA1]/50 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap gap-2 border-b border-[#B7ADA1]/30 pb-3">
              {(Object.keys(craftTabs) as Array<keyof typeof craftTabs>).map((key) => {
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`px-3.5 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#87ADA1] text-[#0E0E10] font-semibold'
                        : 'bg-transparent text-[#7A736D] hover:text-[#0E0E10]'
                    }`}
                  >
                    {isAr ? craftTabs[key].labelAr : craftTabs[key].labelEn}
                  </button>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-[#28282E] font-light leading-relaxed min-h-[3.5rem]">
              {isAr ? craftTabs[activeTab].textAr : craftTabs[activeTab].textEn}
            </p>
          </div>

          {/* 3 Architectural Pillars */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="border-s-2 border-[#87ADA1] ps-3">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7A736D] font-semibold">01</span>
              <p className="font-serif text-base sm:text-lg text-[#0E0E10] mt-0.5">
                {isAr ? 'انسيابية' : 'Fluidity'}
              </p>
            </div>
            <div className="border-s-2 border-[#87ADA1] ps-3">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7A736D] font-semibold">02</span>
              <p className="font-serif text-base sm:text-lg text-[#0E0E10] mt-0.5">
                {isAr ? 'توازن' : 'Balance'}
              </p>
            </div>
            <div className="border-s-2 border-[#87ADA1] ps-3">
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7A736D] font-semibold">03</span>
              <p className="font-serif text-base sm:text-lg text-[#0E0E10] mt-0.5">
                {isAr ? 'حرية' : 'Freedom'}
              </p>
            </div>
          </div>

          {/* Dual Conversion Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a
              href={data?.cta_url || '/pages/about-us'}
              className="inline-flex items-center justify-center gap-3 bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
            >
              <span>{isAr ? 'اكتشفي قصتنا' : 'Read Our Story'}</span>
              <span aria-hidden="true">{isAr ? '←' : '→'}</span>
            </a>

            <a
              href="/products"
              className="inline-flex items-center justify-center bg-transparent hover:bg-[#F2F1EE] text-[#0E0E10] border border-[#0E0E10]/40 hover:border-[#0E0E10] px-7 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
            >
              {isAr ? 'تسوقي الإصدارات' : 'Shop Releases'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}