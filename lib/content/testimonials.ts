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
    name: "عميلة سندرين",
    city: "القاهرة",
    text: "بصي دي بشرتي أتعدل شويا الحمد لله! بس ف شويا حبوب صغننين أفضل وراهم لحد م همشيهم إن شاء الله يا أنا يا الحبوب ف وشي 😂❤️",
    stars: 5,
    date: "2026-04-12",
    verified: true,
    beforeAfterImage: "/reviews/real-review-1.jpg",
  },
  {
    name: "مريم",
    city: "الإسكندرية",
    text: "أنا داخله أشكرك بجد ع المجهود ده وان وصلت للنتيجه حلوه و حبها برغم ان انا كنت خلاص يأست بجد شكرا ليكي السيرم اجمل حاجه جبتها و هكررها و مش هبطل اجيبه أنا بشكر ربنا ان وراني الفيديو بتاعك رغم ان كنت خايفة مشيت ع الروتين بتاعك زي م قولتي ❤️❤️❤️",
    stars: 5,
    date: "2026-04-11",
    verified: true,
    beforeAfterImage: "/reviews/real-review-2.jpg",
  },
  {
    name: "ندى",
    city: "الجيزة",
    text: "النتيجة تحفة اللهم بارك، بشرتي بقت ناعمة وصافية جداً والمسام صغرت بشكل ملحوظ. فعلاً السيروم ده سحر!",
    stars: 5,
    date: "2026-04-10",
    verified: true,
    beforeAfterImage: "/reviews/real-review-3.jpg",
  },
];


