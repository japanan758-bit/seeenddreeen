"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "هل المنتج آمن للاستخدام؟",
    answer: "نعم، سيروم الجمال طبيعي 100% ومكوناته آمنة تماماً. تم اختباره من قِبل متخصصين وأثبت فعاليته.",
  },
  {
    question: "كم مرة يجب استخدام السيروم؟",
    answer: "للحصول على أفضل النتائج، استخدمي السيروم مرتين يومياً صباحاً ومساءً.",
  },
  {
    question: "متى تظهر النتائج؟",
    answer: "معظم العميلات يلاحظن تحسناً واضحاً خلال أسبوعين من الاستخدام المنتظم.",
  },
  {
    question: "هل يمكن إرجاع المنتج؟",
    answer: "نعم، نوفر ضمان استرداد كامل خلال 14 يوم إذا لم يناسبك المنتج.",
  },
  {
    question: "ما هي طرق الدفع المتاحة؟",
    answer: "نقبل الدفع المسبق فقط عبر فودافون كاش وإنستا باي لضمان سرعة وجدية الطلب.",
  },
  {
    question: "كم يستغرق التوصيل؟",
    answer: "24-48 ساعة في القاهرة والإسكندرية، و2-4 أيام في باقي المحافظات.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-14 md:py-20 bg-stone-50">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            أسئلة شائعة
          </h2>
          <p className="text-stone-400 text-sm">إجابات لأكثر الأسئلة شيوعاً</p>
        </div>

        <div className="space-y-2 max-w-2xl mx-auto">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden ${openIndex === idx ? "border-rose-200 shadow-sm" : "border-stone-100"
                }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-5 py-4 text-right flex items-center justify-between gap-3"
                aria-expanded={openIndex === idx}
              >
                <span className="font-semibold text-stone-800 text-sm md:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-rose-400 shrink-0 transition-transform duration-200 ${openIndex === idx ? "rotate-180" : ""
                    }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${openIndex === idx ? "max-h-40" : "max-h-0"
                  }`}
              >
                <p className="px-5 pb-4 text-stone-500 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
