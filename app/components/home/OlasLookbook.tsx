import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasLookbookProps {
  data?: {
    banner_image?: string;
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
    cta_url?: string;
    quote_ar?: string;
    quote_en?: string;
    quote_author_ar?: string;
    quote_author_en?: string;
  };
}

export function OlasLookbook({ data }: OlasLookbookProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const bannerImage =
    data?.banner_image ||
    'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1600&q=85';

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-20">
        
        {/* Full-Width Architectural Editorial Lookbook Banner */}
        <div className="relative bg-[#0E0E10] text-[#F2F1EE] overflow-hidden border border-[#B7ADA1]/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Copy Side */}
            <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#87ADA1] text-[#0E0E10]">
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold">
                    {isAr ? data?.eyebrow_ar || 'إطلالات أولاس' : data?.eyebrow_en || 'Editorial Lookbook'}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#F2F1EE]">
                  {isAr
                    ? data?.title_ar || 'من الاستوديو إلى إيقاع يومكِ.'
                    : data?.title_en || 'From Studio Stillness to Everyday Rhythm.'}
                </h2>

                <p className="text-xs sm:text-sm text-[#B7ADA1] font-light leading-relaxed">
                  {isAr
                    ? data?.subtitle_ar ||
                      'تنسيقات متكاملة بألوان البيج الرملي، السماوي الهادئ، والأسود المطفي تمنحكِ إطلالة راقية في كل وقت.'
                    : data?.subtitle_en ||
                      'Monochrome and sky-slate tonal sets designed to layer effortlessly from morning sessions to city errands.'}
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={data?.cta_url || '/products'}
                  className="inline-flex items-center gap-3 bg-[#87ADA1] hover:bg-[#F2F1EE] text-[#0E0E10] px-7 py-4 text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300"
                >
                  <span>{isAr ? 'تسوقي الإطلالات' : 'Shop the Edit'}</span>
                  <span aria-hidden="true">{isAr ? '←' : '→'}</span>
                </a>
              </div>
            </div>

            {/* Wide Campaign Image Side */}
            <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[440px]">
              <img
                src={bannerImage}
                alt="OLAS Editorial Lookbook"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E10]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0E0E10] lg:via-transparent lg:to-transparent" />
            </div>
          </div>
        </div>

        {/* Client Editorial Testimonial Quote */}
        <div className="max-w-4xl mx-auto text-center space-y-6 px-4">
          <div className="flex items-center justify-center gap-1.5 text-[#87ADA1] text-sm tracking-widest">
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>

          <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#0E0E10] leading-relaxed font-normal">
            {isAr
              ? data?.quote_ar ||
                '«ملمس القماش وقصّة التصميم استثنائية بكل معنى الكلمة — نعومة فائقة وثبات مثالي طوال اليوم.»'
              : data?.quote_en ||
                '“The fabric weight and tailored drape feel truly elevated — effortless support from morning studio sessions to evening.”'}
          </blockquote>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#0E0E10]">
              {isAr ? data?.quote_author_ar || 'نورة العتيبي' : data?.quote_author_en || 'Noura Al-Otaibi'}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A736D]">
              {isAr ? 'الرياض · عميلة موثقة' : 'Riyadh · Verified Client'}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}