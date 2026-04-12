export interface Testimonial {
  name: string;
  city: string;
  text: string;
  stars: number;
  date: string;
  verified?: boolean;
  avatar?: string;
  beforeAfterImage?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "منة عبدالله",
    city: "القاهرة",
    text: "بصي دي بشرتي أتعدل شوية الحمد لله! بس شوية حبوب صغنين أفضل وارهم لحد م همشيهم إن شاء الله. السيروم ده فرق معايا فعلاً من أول أسبوع.",
    stars: 5,
    date: "2026-03-28",
    verified: true,
    beforeAfterImage: "/customer-before-after-1.jpg",
  },
  {
    name: "كيكة ٢",
    city: "الإسكندرية",
    text: "أنا داخله أشكرك بجد ع المجهود ده وان وصلت للنتيجة الحلوة وحبها برغم إن أنا كنت خلاص يأست. شكراً بجد شكراً ليكي السيروم أجمل حاجة جبتها وهكررها ❤️❤️❤️❤️❤️",
    stars: 5,
    date: "2026-04-01",
    verified: true,
    beforeAfterImage: "/customer-before-after-2.jpg",
  },
  {
    name: "سارة أحمد",
    city: "الجيزة",
    text: "شاء الله أنا مش شايفه أي حبوب أصلاً بشرتك بقت تحفة اللهم بارك. السيروم ده غير حياتي والنتيجة واضحة جداً بعد أسبوعين بس!",
    stars: 5,
    date: "2026-03-15",
    verified: true,
  },
  {
    name: "نورهان محمد",
    city: "المنصورة",
    text: "التوصيل كان سريع جداً والمنتج أصلي ومغلف بشكل ممتاز. جربت سيرومات كتير قبل كده بس ده أول واحد يفرق معايا فعلاً. أنصح كل البنات تجربه!",
    stars: 5,
    date: "2026-03-05",
    verified: true,
  },
  {
    name: "هدى السيد",
    city: "طنطا",
    text: "من أحسن المنتجات اللي استخدمتها. بشرتي بقت ناعمة ومشرقة والبقع الداكنة بدأت تخف بعد الأسبوع الأول. هطلب تاني بالتأكيد.",
    stars: 5,
    date: "2026-01-20",
    verified: true,
  },
];
