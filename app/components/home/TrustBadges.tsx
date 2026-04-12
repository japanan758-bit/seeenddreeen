'use client';

const badges = [
  { emoji: '🌿', label: 'مكونات طبيعية' },
  { emoji: '✅', label: 'منتج مرخص' },
  { emoji: '⚡', label: 'نتائج سريعة' },
  { emoji: '🚚', label: 'توصيل سريع' },
];

export function TrustBadges() {
  return (
    <section className="bg-stone-50 border-y border-stone-100 py-5">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-around gap-2 flex-wrap">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2 py-1">
              <span className="text-xl">{badge.emoji}</span>
              <span className="text-sm font-medium text-stone-600">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
