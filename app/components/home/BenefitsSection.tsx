'use client';

const benefits = [
  {
    emoji: '✨',
    title: 'نضارة طبيعية',
    description: 'تركيبة مركزة تمنح بشرتك إشراقاً فورياً ونعومة فائقة.',
  },
  {
    emoji: '🌿',
    title: 'مكونات نقية',
    description: 'طبيعي 100%، خالي من المواد الكيميائية الضارة والبارابين.',
  },
  {
    emoji: '⭐',
    title: 'نتائج مضمونة',
    description: 'أكثر من 93% من العميلات لاحظن فرقاً حقيقياً خلال أسبوعين.',
  },
];

export function BenefitsSection() {
  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                {b.emoji}
              </div>
              <h3 className="font-bold text-stone-800 text-lg mb-3">{b.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>

        {/* أيقونات الثقة المدمجة بشكل بسيط */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 border-t border-stone-50 pt-8 opacity-70">
          {[
            { label: 'شحن سريع لكافة المحافظات', icon: '🚚' },
            { label: 'الدفع عند الاستلام', icon: '🤝' },
            { label: 'ضمان استرجاع 14 يوم', icon: '✅' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-stone-400 text-xs font-medium">
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

