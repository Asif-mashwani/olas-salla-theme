import { useEffect, useState } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

interface SallaProductItem {
  id: number;
  name: string;
  url: string;
  price?: { amount: number; currency: string };
  regular_price?: { amount: number; currency: string };
  sale_price?: { amount: number; currency: string };
  image?: { url: string; alt?: string };
  main_image?: string;
  is_available?: boolean;
  promotion_title?: string;
}

interface OlasLiveProductsProps {
  data?: {
    eyebrow_ar?: string;
    eyebrow_en?: string;
    title_ar?: string;
    title_en?: string;
    subtitle_ar?: string;
    subtitle_en?: string;
    limit?: number;
    cta_url?: string;
  };
}

export function OlasLiveProducts({ data }: OlasLiveProductsProps) {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';
  const [products, setProducts] = useState<SallaProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState<number | null>(null);

  const limit = Number(data?.limit) || 6;

  useEffect(() => {
    let active = true;
    async function loadStoreProducts() {
      try {
        const sallaApi = (window as any).salla;
        if (sallaApi?.product?.fetch) {
          const response = await sallaApi.product.fetch({
            source: 'latest',
            limit,
          });
          if (active && Array.isArray(response?.data)) {
            setProducts(response.data);
          }
        }
      } catch (err) {
        console.error('Failed to fetch OLAS products:', err);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStoreProducts();
    return () => {
      active = false;
    };
  }, [limit]);

  const handleQuickAdd = async (e: React.MouseEvent, product: SallaProductItem) => {
    e.preventDefault();
    e.stopPropagation();
    const sallaApi = (window as any).salla;
    if (!sallaApi?.cart?.addItem) {
      window.location.href = product.url;
      return;
    }
    try {
      setAddingId(product.id);
      await sallaApi.cart.addItem({ id: product.id, quantity: 1 });
      sallaApi.event?.dispatch('cart::open');
    } catch {
      // If product requires size selection, navigate directly to single product page
      window.location.href = product.url;
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className="w-full bg-[#F2F1EE] text-[#0E0E10] py-14 lg:py-20 border-b border-[#B7ADA1]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#B7ADA1]/40">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EAE6DF] border border-[#B7ADA1]/50">
              <span className="w-2 h-2 rounded-full bg-[#87ADA1]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#0E0E10] font-medium">
                {isAr
                  ? data?.eyebrow_ar || 'وصل حديثاً · المتجر'
                  : data?.eyebrow_en || 'New Arrivals · Live Catalog'}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#0E0E10] leading-tight">
              {isAr
                ? data?.title_ar || 'أحدث إصدارات أولاس'
                : data?.title_en || 'Latest OLAS Releases'}
            </h2>

            <p className="text-xs sm:text-sm text-[#7A736D] font-light">
              {isAr
                ? data?.subtitle_ar || 'تُحدّث تلقائياً فور إضافة منتجات جديدة إلى المتجر.'
                : data?.subtitle_en || 'Automatically synced with our Riyadh studio inventory.'}
            </p>
          </div>

          <a
            href={data?.cta_url || '/products'}
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] font-medium text-[#0E0E10] hover:text-[#87ADA1] border-b border-[#0E0E10] hover:border-[#87ADA1] pb-1.5 self-start md:self-auto transition-colors"
          >
            <span>{isAr ? 'تسوقي الكل' : 'Shop All Products'}</span>
            <span aria-hidden="true">{isAr ? '←' : '→'}</span>
          </a>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="space-y-4 animate-pulse">
                <div className="aspect-[3/4] w-full bg-[#EAE6DF]" />
                <div className="h-4 bg-[#EAE6DF] w-2/3" />
                <div className="h-3 bg-[#EAE6DF] w-1/3" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State (If Client Hasn't Uploaded Products Yet) */}
        {!loading && products.length === 0 && (
          <div className="bg-[#EAE6DF]/60 border border-[#B7ADA1]/50 p-10 text-center space-y-3">
            <p className="font-serif text-xl text-[#0E0E10]">
              {isAr ? 'قريباً — الإصدار الجديد' : 'New Release Arriving Soon'}
            </p>
            <p className="text-xs text-[#7A736D]">
              {isAr
                ? 'ستظهر المنتجات هنا تلقائياً فور إضافتها في لوحة تحكم سلة.'
                : 'Products added in your Salla dashboard will appear here automatically.'}
            </p>
          </div>
        )}

        {/* Live Salla Product Grid (Single Clean Product Image + Direct Single Product Link + Quick Add) */}
        {!loading && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {products.map((product) => {
              const imgUrl =
                product.image?.url ||
                product.main_image ||
                'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=85';

              const displayPrice =
                product.sale_price?.amount ??
                product.price?.amount ??
                product.regular_price?.amount ??
                0;

              const currency = product.price?.currency || 'SAR';

              return (
                <div
                  key={product.id}
                  className="group bg-[#EAE6DF]/40 border border-[#B7ADA1]/40 hover:border-[#0E0E10]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Single Product Image Frame (3:4 Portrait) */}
                    <a
                      href={product.url}
                      className="relative block aspect-[3/4] w-full bg-[#EAE6DF] overflow-hidden"
                    >
                      <img
                        src={imgUrl}
                        alt={product.image?.alt || product.name}
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />

                      {product.promotion_title && (
                        <span className="absolute top-4 start-4 bg-[#87ADA1] text-[#0E0E10] px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold">
                          {product.promotion_title}
                        </span>
                      )}

                      {product.is_available === false && (
                        <span className="absolute top-4 end-4 bg-[#0E0E10] text-[#F2F1EE] px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
                          {isAr ? 'نفدت الكمية' : 'Sold Out'}
                        </span>
                      )}

                      {/* Quick Add / Select Size Trigger */}
                      <div className="absolute inset-x-4 bottom-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button
                          type="button"
                          onClick={(e) => handleQuickAdd(e, product)}
                          disabled={addingId === product.id || product.is_available === false}
                          className="w-full bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium shadow-lg transition-colors"
                        >
                          {addingId === product.id
                            ? isAr
                              ? 'جاري الإضافة...'
                              : 'Adding...'
                            : isAr
                            ? 'أضيفي للسلة / اختاري المقاس'
                            : 'Add to Bag / Select Size'}
                        </button>
                      </div>
                    </a>

                    {/* Product Title & Price */}
                    <div className="p-5 flex items-baseline justify-between gap-4">
                      <a href={product.url} className="block">
                        <h3 className="font-serif text-lg sm:text-xl text-[#0E0E10] group-hover:text-[#7A736D] transition-colors">
                          {product.name}
                        </h3>
                      </a>
                      <span
                        dir="ltr"
                        className="text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#0E0E10] shrink-0"
                      >
                        {displayPrice} {currency}
                      </span>
                    </div>
                  </div>

                  {/* Single Product Page & Checkout Bar */}
                  <div className="px-5 py-3 bg-[#EAE6DF]/75 border-t border-[#B7ADA1]/30 flex items-center justify-between text-[11px]">
                    <span className="text-[#7A736D]">
                      {isAr ? 'متوفر عبر تابي وتمارا' : 'Tabby & Tamara available'}
                    </span>
                    <a
                      href={product.url}
                      className="uppercase tracking-[0.18em] font-semibold text-[#0E0E10] hover:text-[#87ADA1]"
                    >
                      {isAr ? 'التفاصيل ←' : 'View →'}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}