import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasCollectionProps {
  data?: {
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
    card1_image?: string;
    card1_tag_ar?: string;
    card1_tag_en?: string;
    card1_title_ar?: string;
    card1_title_en?: string;
    card1_subtitle_ar?: string;
    card1_subtitle_en?: string;
    card1_price?: string;
    card1_url?: string;
    card2_image?: string;
    card2_tag_ar?: string;
    card2_tag_en?: string;
    card2_title_ar?: string;
    card2_title_en?: string;
    card2_subtitle_ar?: string;
    card2_subtitle_en?: string;
    card2_price?: string;
    card2_url?: string;
    card3_image?: string;
    card3_tag_ar?: string;
    card3_tag_en?: string;
    card3_title_ar?: string;
    card3_title_en?: string;
    card3_subtitle_ar?: string;
    card3_subtitle_en?: string;
    card3_price?: string;
    card3_url?: string;
    cta_url?: string;
  };
}

export function OlasCollection({ data }: OlasCollectionProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';
  const [activeFilter, setActiveFilter] = useState<'all' | 'activewear' | 'loungewear'>('all');

  const items = [
    {
      id: 1,
      category: 'activewear' as const,
      image:
        data?.card1_image ||
        'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1000&q=85',
      tag: isAr ? data?.card1_tag_ar || 'الأكثر طلباً' : data?.card1_tag_en || 'Bestseller',
      title: isAr ? data?.card1_title_ar || 'طقم الحركة الانسيابي' : data?.card1_title_en || 'Aura Sculpt Set',
      subtitle: isAr
        ? data?.card1_subtitle_ar || 'نسيج ناعم عالي المرونة · دعم متوسط إلى عالي'
        : data?.card1_subtitle_en || 'Second-skin sculpting weave · Medium-to-high support',
      price: data?.card1_price || '420 SAR',
      installment: isAr ? 'أو 105 SAR × 4 دفعات عبر تابي' : 'Or 4 × 105 SAR with Tabby',
      swatches: ['#0E0E10', '#87ADA1', '#B7ADA1'],
      url: data?.card1_url || '/products',
    },
    {
      id: 2,
      category: 'activewear' as const,
      image:
        data?.card2_image ||
        'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=1000&q=85',
      tag: isAr ? data?.card2_tag_ar || 'وصل حديثاً' : data?.card2_tag_en || 'New Arrival',
      title: isAr ? data?.card2_title_ar || 'توب الاستوديو المرن' : data?.card2_title_en || 'Flow Studio Top',
      subtitle: isAr
        ? data?.card2_subtitle_ar || 'تهوية مثالية وقصّة انسيابية تمنحكِ حرية الحركة'
        : data?.card2_subtitle_en || 'Breathable matte finish · Architectural back cut',
      price: data?.card2_price || '240 SAR',
      installment: isAr ? 'أو 60 SAR × 4 دفعات عبر تمارا' : 'Or 4 × 60 SAR with Tamara',
      swatches: ['#87ADA1', '#F2F1EE', '#0E0E10'],
      url: data?.card2_url || '/products',
    },
    {
      id: 3,
      category: 'loungewear' as const,
      image:
        data?.card3_image ||
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85',
      tag: isAr ? data?.card3_tag_ar || 'إصدار محدود' : data?.card3_tag_en || 'Limited Edition',
      title: isAr ? data?.card3_title_ar || 'طقم الرمال اليومي' : data?.card3_title_en || 'Sand Lounge Co-ord',
      subtitle: isAr
        ? data?.card3_subtitle_ar || 'ملمس قطني فاخر للإطلالات اليومية والاسترخاء'
        : data?.card3_subtitle_en || 'Ultra-soft modal blend · Effortless all-day drape',
      price: data?.card3_price || '480 SAR',
      installment: isAr ? 'أو 120 SAR × 4 دفعات عبر تابي' : 'Or 4 × 120 SAR with Tabby',
      swatches: ['#EAE6DF', '#B7ADA1', '#0E0E10'],
      url: data?.card3_url || '/products',
    },
  ];

  const visibleItems =
    activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-[#B7ADA1]/40">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EAE6DF] border border-[#B7ADA1]/50">
              <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#0E0E10] font-medium">
                {isAr
                  ? data?.eyebrow_ar || 'تشكيلة مختارة · 2026'
                  : data?.eyebrow_en || 'Curated Edit · 2026'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0E0E10] leading-tight">
              {isAr
                ? data?.title_ar || 'قطع أساسية لحركة بلا قيود'
                : data?.title_en || 'Essentials for Effortless Motion'}
            </h2>

            <p className="text-xs sm:text-sm text-[#7A736D] font-light leading-relaxed">
              {isAr
                ? data?.subtitle_ar ||
                  'تصاميم تجمع بين الأناقة الهادئة والأداء العملي، متوفرة بكميات محدودة.'
                : data?.subtitle_en ||
                  'Sculpted silhouettes engineered for studio performance and refined everyday wear.'}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'all' as const, labelAr: 'الكل', labelEn: 'All Pieces' },
              { key: 'activewear' as const, labelAr: 'ملابس رياضية', labelEn: 'Activewear' },
              { key: 'loungewear' as const, labelAr: 'ملابس مريحة', labelEn: 'Loungewear' },
            ].map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] font-medium transition-all border ${
                    active
                      ? 'bg-[#0E0E10] text-[#F2F1EE] border-[#0E0E10]'
                      : 'bg-[#EAE6DF]/70 text-[#0E0E10] border-[#B7ADA1]/50 hover:border-[#0E0E10]'
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Editorial Product Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="group bg-[#EAE6DF]/40 border border-[#B7ADA1]/40 hover:border-[#0E0E10]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 3:4 Portrait Image Frame */}
                <a href={item.url} className="relative block aspect-[3/4] w-full bg-[#EAE6DF] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Subtle Gradient at Bottom for Contrast */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0E10]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Sky-Slate (#87ADA1) Editorial Tag */}
                  <span className="absolute top-4 start-4 bg-[#87ADA1] text-[#0E0E10] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-semibold shadow-xs">
                    {item.tag}
                  </span>

                  {/* Quick-Action Slide-Up Bar */}
                  <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="block w-full text-center bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium shadow-lg transition-colors">
                      {isAr ? 'اختاري المقاس والتفاصيل' : 'Select Size & View'}
                    </span>
                  </div>
                </a>

                {/* Card Content Body */}
                <div className="p-6 space-y-3">
                  {/* Color Swatches + Price Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5" aria-label="Available Colors">
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="w-3.5 h-3.5 rounded-full border border-[#0E0E10]/25"
                        />
                      ))}
                    </div>
                    <span className="text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold text-[#0E0E10]" dir="ltr">
                      {item.price}
                    </span>
                  </div>

                  {/* Product Title */}
                  <a href={item.url} className="block">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0E0E10] group-hover:text-[#7A736D] transition-colors">
                      {item.title}
                    </h3>
                  </a>

                  {/* Fabric & Fit Micro-Copy */}
                  <p className="text-xs text-[#7A736D] font-light leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Footer: Tabby/Tamara Installment Micro-Trigger */}
              <div className="px-6 py-3.5 bg-[#EAE6DF]/80 border-t border-[#B7ADA1]/30 flex items-center justify-between text-[11px]">
                <span className="text-[#28282E]/85 font-light">{item.installment}</span>
                <a
                  href={item.url}
                  className="uppercase tracking-[0.18em] font-semibold text-[#0E0E10] hover:text-[#87ADA1]"
                >
                  {isAr ? 'تسوقي ←' : 'Shop →'}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Collection Conversion Banner */}
        <div className="mt-14 pt-8 border-t border-[#B7ADA1]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs sm:text-sm text-[#28282E]/80 font-light text-center sm:text-start">
            {isAr
              ? 'تبحثين عن مقاسكِ المثالي؟ فريق أولاس جاهز لمساعدتكِ في اختيار القصة الأنسب.'
              : 'Unsure about your fit? Our Riyadh concierge is available for personalized sizing guidance.'}
          </p>

          <a
            href={data?.cta_url || '/products'}
            className="inline-flex items-center justify-center gap-3 bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 shrink-0"
          >
            <span>{isAr ? 'استكشفي كامل المجموعة' : 'Explore Full Collection'}</span>
            <span aria-hidden="true">{isAr ? '←' : '→'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}