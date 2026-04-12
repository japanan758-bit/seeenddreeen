'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface HeroSectionProps {
  onScrollToOrder: () => void;
}

export function HeroSection({ onScrollToOrder }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-white py-10 md:py-20">
      {/* خلفية ناعمة */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-50 rounded-full -translate-y-1/2 translate-x-1/3 opacity-60" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-50 rounded-full translate-y-1/2 -translate-x-1/3 opacity-50" />
      </div>

      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* النص */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-right order-2 md:order-1"
          >
            <span className="inline-block bg-rose-50 text-rose-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-rose-100">
              خصم 25% · لفترة محدودة فقط
            </span>

            <h1 className="text-3xl md:text-5xl font-bold text-stone-900 leading-snug mb-4">
              سيروم الجمال
              <span className="block text-rose-500 mt-1">لمسة واحدة تكفي</span>
            </h1>

            <p className="text-stone-500 text-sm md:text-base leading-relaxed mb-8 max-w-sm mx-auto md:mx-0">
              سيروم طبيعي 100% يمنح بشرتك نضارة وإشراقاً حقيقياً. نتائج واضحة خلال أسبوعين فقط.
            </p>

            {/* إحصائيات */}
            <div className="flex gap-6 justify-center md:justify-start mb-8">
              {[
                { value: '4.9', label: 'تقييم' },
                { value: '+500', label: 'عميلة' },
                { value: '14', label: 'يوم ضمان' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-xl font-bold text-stone-800">{stat.value}</p>
                  <p className="text-xs text-stone-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
              <button
                onClick={onScrollToOrder}
                className="w-full sm:w-auto bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 px-8 rounded-xl transition-all hover:shadow-lg hover:shadow-rose-200 active:scale-[0.98]"
              >
                اطلبي الآن
              </button>
              <div className="flex items-center gap-2">
                <span className="text-stone-400 line-through text-sm">460 ج.م</span>
                <span className="text-2xl font-bold text-rose-500">360 ج.م</span>
              </div>
            </div>
          </motion.div>

          {/* الصورة */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative order-1 md:order-2 flex justify-center"
          >
            {/* دائرة خلفية ديكورية */}
            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-full opacity-80" />

            {/* الصورة الرئيسية - mix-blend-mode يشيل الخلفية الرمادية */}
            <div className="relative z-10 w-56 h-72 md:w-72 md:h-96">
              <Image
                src="/product-serum-1.jpg"
                alt="سيروم الجمال الطبيعي"
                fill
                className="object-contain mix-blend-multiply drop-shadow-2xl"
                style={{ filter: 'contrast(1.05) saturate(1.1)' }}
                priority
              />
            </div>

            {/* صورة ثانية صغيرة */}
            <div className="absolute bottom-4 left-0 z-20 w-20 h-28 md:w-24 md:h-32 rounded-2xl overflow-hidden shadow-xl border-2 border-white">
              <Image
                src="/product-serum-2.jpg"
                alt="سيروم الجمال - زاوية أخرى"
                fill
                className="object-contain mix-blend-multiply bg-white"
                style={{ filter: 'contrast(1.05) saturate(1.1)' }}
              />
            </div>

            {/* Badge السعر */}
            <div className="absolute -bottom-2 right-4 md:right-8 z-20 bg-white rounded-2xl px-4 py-2 shadow-lg border border-stone-100">
              <p className="text-xs text-stone-400">بعد الخصم</p>
              <p className="text-lg font-bold text-rose-500">360 ج.م</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
