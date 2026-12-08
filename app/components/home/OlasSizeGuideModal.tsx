import { useState, useEffect } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';

export function OlasSizeGuideModal() {
  const { locale } = useTranslation();
  const isAr = locale === 'ar';

  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [selectedFit, setSelectedFit] = useState<'sculpt' | 'relaxed'>('sculpt');

  // Listen for custom global trigger `olas:size-guide` from any button or link
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('olas:size-guide', handler);
    return () => window.removeEventListener('olas:size-guide', handler);
  }, []);

  if (!open) return null;

  const sizes = [
    { size: 'XS', bustCm: '78–82', waistCm: '60–64', hipsCm: '86–90', bustIn: '30.5–32', waistIn: '23.5–25', hipsIn: '34–35.5' },
    { size: 'S', bustCm: '83–87', waistCm: '65–69', hipsCm: '91–95', bustIn: '32.5–34', waistIn: '25.5–27', hipsIn: '36–37.5' },
    { size: 'M', bustCm: '88–92', waistCm: '70–74', hipsCm: '96–100', bustIn: '34.5–36', waistIn: '27.5–29', hipsIn: '38–39.5' },
    { size: 'L', bustCm: '93–98', waistCm: '75–80', hipsCm: '101–106', bustIn: '36.5–38.5', waistIn: '29.5–31.5', hipsIn: '40–41.5' },
    { size: 'XL', bustCm: '99–104', waistCm: '81–86', hipsCm: '107–112', bustIn: '39–41', waistIn: '32–34', hipsIn: '42–44' },
  ];

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 bg-[#0E0E10]/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#F2F1EE] text-[#0E0E10] border border-[#B7ADA1] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="bg-[#0E0E10] text-[#F2F1EE] px-6 py-5 flex items-center justify-between border-b border-[#87ADA1]/40">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.24em] text-[#87ADA1]">
              {isAr ? 'أولاس · دليل المقاسات' : 'OLAS · Fit & Sizing'}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl tracking-wide mt-0.5">
              {isAr ? 'جدول المقاسات المعتمد' : 'Studio Size Guide'}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Size Guide"
            className="text-[#B7ADA1] hover:text-[#87ADA1] p-1.5 text-base"
          >
            ✕
          </button>
        </div>

        {/* Controls: Unit Toggle (CM / IN) + Fit Preference */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#B7ADA1]/40">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedFit('sculpt')}
                className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] font-medium border transition-colors ${
                  selectedFit === 'sculpt'
                    ? 'bg-[#87ADA1] text-[#0E0E10] border-[#87ADA1] font-semibold'
                    : 'bg-[#EAE6DF] text-[#0E0E10] border-[#B7ADA1]/50'
                }`}
              >
                {isAr ? 'قصة مشدودة (Activewear)' : 'Sculpt Fit (Activewear)'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedFit('relaxed')}
                className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] font-medium border transition-colors ${
                  selectedFit === 'relaxed'
                    ? 'bg-[#87ADA1] text-[#0E0E10] border-[#87ADA1] font-semibold'
                    : 'bg-[#EAE6DF] text-[#0E0E10] border-[#B7ADA1]/50'
                }`}
              >
                {isAr ? 'قصة مريحة (Loungewear)' : 'Relaxed Fit (Loungewear)'}
              </button>
            </div>

            {/* CM / IN Toggle */}
            <div className="inline-flex border border-[#0E0E10]">
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold ${
                  unit === 'cm' ? 'bg-[#0E0E10] text-[#F2F1EE]' : 'bg-transparent text-[#0E0E10]'
                }`}
              >
                CM
              </button>
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold ${
                  unit === 'in' ? 'bg-[#0E0E10] text-[#F2F1EE]' : 'bg-transparent text-[#0E0E10]'
                }`}
              >
                IN
              </button>
            </div>
          </div>

          {/* Measurement Table */}
          <div className="overflow-x-auto border border-[#B7ADA1]/50 bg-[#EAE6DF]/50">
            <table className="w-full text-xs text-center">
              <thead>
                <tr className="bg-[#0E0E10] text-[#F2F1EE] uppercase tracking-[0.2em] text-[10px]">
                  <th className="py-3.5 px-4">{isAr ? 'المقاس' : 'Size'}</th>
                  <th className="py-3.5 px-4">{isAr ? 'الصدر' : 'Bust'}</th>
                  <th className="py-3.5 px-4">{isAr ? 'الخصر' : 'Waist'}</th>
                  <th className="py-3.5 px-4">{isAr ? 'الأرداف' : 'Hips'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B7ADA1]/40">
                {sizes.map((row) => (
                  <tr key={row.size} className="hover:bg-[#87ADA1]/20 transition-colors">
                    <td className="py-3.5 px-4 font-serif font-semibold text-sm text-[#0E0E10]">
                      {row.size}
                    </td>
                    <td className="py-3.5 px-4 text-[#28282E]" dir="ltr">
                      {unit === 'cm' ? `${row.bustCm} cm` : `${row.bustIn}"`}
                    </td>
                    <td className="py-3.5 px-4 text-[#28282E]" dir="ltr">
                      {unit === 'cm' ? `${row.waistCm} cm` : `${row.waistIn}"`}
                    </td>
                    <td className="py-3.5 px-4 text-[#28282E]" dir="ltr">
                      {unit === 'cm' ? `${row.hipsCm} cm` : `${row.hipsIn}"`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Fit Advisory Note */}
          <div className="bg-[#EAE6DF] p-4 border-s-2 border-[#87ADA1] text-xs text-[#28282E] leading-relaxed">
            {selectedFit === 'sculpt'
              ? isAr
                ? 'نصيحة المقاس: تصاميم أولاس الرياضية مصممة بقماش عالي المرونة. إذا كنتِ بين مقاسين، اختاري المقاس الأكبر لراحة يومية أو الأصغر لدعم أشد.'
                : 'Fit Note: OLAS activewear features four-way sculpting compression. If you are between sizes, size up for everyday comfort or size down for firmer studio support.'
              : isAr
              ? 'نصيحة المقاس: قطع الاسترخاء مصممة بقصة انسيابية مريحة. اختاري مقاسكِ المعتاد.'
              : 'Fit Note: OLAS loungewear is cut with an effortless relaxed drape. Take your true size.'}
          </div>

          {/* Direct WhatsApp Fit Concierge CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <span className="text-[11px] text-[#7A736D]">
              {isAr ? 'هل تحتاجين مساعدة شخصية في اختيار المقاس؟' : 'Need personal sizing advice?'}
            </span>
            <a
              href={`https://wa.me/966505561691?text=${encodeURIComponent(
                isAr ? 'مرحباً أولاس، أحتاج مساعدة في اختيار المقاس المناسب.' : 'Hello OLAS, I would like help choosing my size.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto text-center bg-[#0E0E10] hover:bg-[#87ADA1] text-[#F2F1EE] hover:text-[#0E0E10] px-6 py-3 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              {isAr ? 'اسألي مستشارة المقاسات' : 'Ask Fit Concierge'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}