'use client';

const steps = [
  {
    num: '01',
    emoji: '🧼',
    title: 'نظفي وجهك',
    description: 'اغسلي وجهك جيداً وجففيه بلطف',
  },
  {
    num: '02',
    emoji: '💆',
    title: 'ضعي السيروم',
    description: '2-3 نقاط على الوجه والرقبة',
  },
  {
    num: '03',
    emoji: '🌟',
    title: 'استمتعي بالنتيجة',
    description: 'دلكي بلطف حتى الامتصاص الكامل',
  },
];

export function HowToUseSection() {
  return (
    <section className="py-14 md:py-20 bg-stone-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            طريقة الاستخدام
          </h2>
          <p className="text-stone-400 text-sm">3 خطوات بسيطة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative bg-white rounded-2xl p-6 shadow-sm border border-stone-100 text-center">
              {/* رقم الخطوة */}
              <span className="absolute top-4 left-4 text-xs font-bold text-stone-200 font-mono">
                {step.num}
              </span>
              <span className="text-4xl block mb-4">{step.emoji}</span>
              <h3 className="font-bold text-stone-800 mb-2">{step.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed">{step.description}</p>

              {/* خط الربط */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -left-3 w-6 h-px bg-stone-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
