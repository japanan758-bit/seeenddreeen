'use client';

const benefits = [
  {
    emoji: '✨',
    title: 'نضارة فورية',
    description: 'توهج طبيعي من أول استخدام',
  },
  {
    emoji: '💧',
    title: 'ترطيب عميق',
    description: 'يمتص بسرعة ويترك البشرة ناعمة',
  },
  {
    emoji: '🕐',
    title: 'مكافحة الشيخوخة',
    description: 'يقلل التجاعيد والخطوط الدقيقة',
  },
  {
    emoji: '🌸',
    title: 'بشرة مشرقة',
    description: 'يخفف البقع الداكنة والتصبغات',
  },
  {
    emoji: '🛡️',
    title: 'حماية قوية',
    description: 'مضادات أكسدة طبيعية 100%',
  },
  {
    emoji: '⭐',
    title: 'نتائج مضمونة',
    description: '93% لاحظن فرق خلال أسبوعين',
  },
];

export function BenefitsSection() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            لماذا سيروم الجمال؟
          </h2>
          <p className="text-stone-400 text-sm">فوائد حقيقية تثبتها التجارب</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="group bg-stone-50 hover:bg-rose-50 rounded-2xl p-5 transition-all duration-200 border border-transparent hover:border-rose-100"
            >
              <span className="text-3xl block mb-3">{b.emoji}</span>
              <h3 className="font-bold text-stone-800 text-sm md:text-base mb-1">{b.title}</h3>
              <p className="text-stone-400 text-xs leading-relaxed">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
