'use client';

import Image from 'next/image';
import { Star, BadgeCheck } from 'lucide-react';
import { Testimonial } from '@/lib/content/testimonials';

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  return `${date.getDate()} ${months[date.getMonth()]}`;
}

export function TestimonialCard({ name, city, text, stars, date, verified, beforeAfterImage }: Testimonial) {
  return (
    <article className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow w-[300px] md:w-[320px] overflow-hidden flex flex-col">
      {/* صورة قبل وبعد */}
      {beforeAfterImage && (
        <div className="relative w-full h-48 bg-stone-100">
          <Image
            src={beforeAfterImage}
            alt={`نتيجة ${name}`}
            fill
            className="object-cover object-top"
            sizes="320px"
          />
          <span className="absolute bottom-2 right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            نتيجة حقيقية ✓
          </span>
        </div>
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* نجوم */}
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < stars ? 'text-amber-400 fill-amber-400' : 'text-stone-200 fill-stone-200'}`}
            />
          ))}
        </div>

        {/* النص */}
        <p className="text-stone-600 text-sm leading-relaxed flex-1">{text}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-stone-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-sm shrink-0">
              {name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <p className="font-semibold text-xs text-stone-800">{name}</p>
                {verified && <BadgeCheck className="w-3 h-3 text-emerald-500" />}
              </div>
              <p className="text-[10px] text-stone-400">{city}</p>
            </div>
          </div>
          <time dateTime={date} className="text-[10px] text-stone-300">
            {formatDate(date)}
          </time>
        </div>
      </div>
    </article>
  );
}
