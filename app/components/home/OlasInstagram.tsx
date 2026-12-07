import { useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface OlasInstagramProps {
  data?: {
    handle?: string;
    instagram_url?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
    post1_image?: string;
    post1_caption_ar?: string;
    post1_caption_en?: string;
    post2_image?: string;
    post2_caption_ar?: string;
    post2_caption_en?: string;
    post3_image?: string;
    post3_caption_ar?: string;
    post3_caption_en?: string;
    post4_image?: string;
    post4_caption_ar?: string;
    post4_caption_en?: string;
  };
}

export function OlasInstagram({ data }: OlasInstagramProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const handle = data?.handle || '@olas.sa';
  const igUrl = data?.instagram_url || 'https://instagram.com/olas.sa';

  const posts = [
    {
      image:
        data?.post1_image ||
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
      caption: isAr
        ? data?.post1_caption_ar || 'انسيابية الحركة في كل تفصيلة · مجموعة 2026'
        : data?.post1_caption_en || 'Fluid movement in every detail · Collection 2026',
      tag: isAr ? 'إطلالة 01' : 'Look 01',
    },
    {
      image:
        data?.post2_image ||
        'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=85',
      caption: isAr
        ? data?.post2_caption_ar || 'تناغم السماوي والبيج الدافئ من أولاس'
        : data?.post2_caption_en || 'Sky-slate & warm alabaster tones by OLAS',
      tag: isAr ? 'إطلالة 02' : 'Look 02',
    },
    {
      image:
        data?.post3_image ||
        'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=85',
      caption: isAr
        ? data?.post3_caption_ar || 'مصممة في الرياض للمرأة العصرية'
        : data?.post3_caption_en || 'Designed in Riyadh for modern motion',
      tag: isAr ? 'إطلالة 03' : 'Look 03',
    },
    {
      image:
        data?.post4_image ||
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85',
      caption: isAr
        ? data?.post4_caption_ar || 'قوة، توازن، وحرية بلا حدود'
        : data?.post4_caption_en || 'Strength, balance, and effortless freedom',
      tag: isAr ? 'إطلالة 04' : 'Look 04',
    },
  ];

  return (
    <section className="w-full bg-[#EAE6DF]/70 border-t border-[#B7ADA1]/40 text-[#0E0E10] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Instagram Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#F2F1EE] border border-[#B7ADA1]/50">
              <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
              <span
                dir="ltr"
                className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#0E0E10]"
              >
                {handle}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0E0E10] leading-tight">
              {isAr ? data?.title_ar || 'تابعي الحركة.' : data?.title_en || 'Follow the movement.'}
            </h2>

            <p className="text-xs sm:text-sm text-[#7A736D] font-light max-w-xl">
              {isAr
                ? data?.subtitle_ar ||
                  'شاركينا إطلالاتكِ اليومية مع أولاس على إنستغرام وكوني أول من يعلم بالإصدارات الجديدة.'
                : data?.subtitle_en ||
                  'Join our Riyadh community on Instagram for styling inspiration, behind-the-scenes studio moments, and drop alerts.'}
            </p>
          </div>

          <a
            href={igUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-7 py-4 text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300 self-start md:self-auto"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            <span dir="ltr">{handle}</span>
          </a>
        </div>

        {/* 4-Column Square Editorial Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {posts.map((post, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedPost(index)}
              className="group relative aspect-square w-full bg-[#F2F1EE] border border-[#B7ADA1]/50 overflow-hidden text-start focus:outline-none"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#0E0E10]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-between">
                <span className="self-start bg-[#87ADA1] text-[#0E0E10] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] font-semibold">
                  {post.tag}
                </span>

                <div className="space-y-2">
                  <p className="text-xs text-[#F2F1EE] font-light line-clamp-2 leading-relaxed">
                    {post.caption}
                  </p>
                  <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#87ADA1] font-medium">
                    {isAr ? 'معاينة المنشور ←' : 'View Post →'}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal when a Gallery Tile is Clicked */}
      {selectedPost !== null && (
        <div
          onClick={() => setSelectedPost(null)}
          className="fixed inset-0 z-50 bg-[#0E0E10]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F2F1EE] text-[#0E0E10] border border-[#B7ADA1] max-w-2xl w-full grid grid-cols-1 sm:grid-cols-2 overflow-hidden shadow-2xl"
          >
            <div className="aspect-square bg-[#EAE6DF]">
              <img
                src={posts[selectedPost].image}
                alt={posts[selectedPost].caption}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#B7ADA1]/40 pb-3">
                  <span dir="ltr" className="text-xs font-semibold tracking-[0.2em] text-[#0E0E10]">
                    {handle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    aria-label="Close"
                    className="text-[#7A736D] hover:text-[#0E0E10] text-sm"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-sm text-[#28282E] font-light leading-relaxed">
                  {posts[selectedPost].caption}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="/products"
                  className="block w-full text-center bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  {isAr ? 'تسوقي الإطلالة' : 'Shop This Look'}
                </a>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-center border border-[#0E0E10]/30 hover:border-[#0E0E10] text-[#0E0E10] py-3 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  {isAr ? 'تابعي حسابنا على إنستغرام' : 'Open on Instagram'}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}