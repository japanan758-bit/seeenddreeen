'use client';

import { TestimonialCard } from './TestimonialCard';
import { testimonials } from '@/lib/content/testimonials';

export function TestimonialsSection() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block bg-rose-50 text-rose-500 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-rose-100">
            آراء حقيقية
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            ماذا قالت عميلاتنا؟
          </h2>
          <p className="text-stone-400 text-sm">أكثر من 300 عميلة سعيدة</p>
        </div>

        <div
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide"
          role="list"
          aria-label="آراء العملاء"
        >
          {testimonials.map((t, i) => (
            <div key={i} role="listitem" className="snap-center shrink-0">
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
