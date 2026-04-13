'use client';

import { ExternalLink } from 'lucide-react';

const platforms = [
  {
    name: 'TikTok',
    handle: '@sendreen2',
    followers: '12.5K',
    description: 'فيديوهات مراجعات حقيقية ونتائج قبل وبعد',
    link: 'https://www.tiktok.com/@sendreen2?_r=1&_t=ZS-95SbVbBBfIT',
    bg: 'bg-stone-900',
    emoji: '🎵',
  },
  {
    name: 'Instagram',
    handle: '@sendreen2',
    followers: '8.2K',
    description: 'صور قبل وبعد ونصائح للعناية بالبشرة',
    link: 'https://www.instagram.com/sendreen2?igsh=cjAzYm5ueTcyN3lh&utm_source=qr',
    bg: 'bg-gradient-to-br from-purple-500 to-pink-500',
    emoji: '📸',
  },
];

export function SocialMediaSection() {
  return (
    <section className="py-8 bg-[#fafafa]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border border-stone-100 bg-white p-8 rounded-3xl">
          <div>
            <h2 className="text-xl font-bold text-stone-900 mb-1">تابعينا للمزيد</h2>
            <p className="text-stone-400 text-sm">شاركينا تجاربك وشوفي نتائج عميلاتنا يومياً</p>
          </div>
          
          <div className="flex gap-4">
            {platforms.map((p, i) => (
              <a
                key={i}
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-stone-50 hover:bg-rose-50 rounded-xl border border-stone-100 hover:border-rose-100 transition-all text-sm font-semibold text-stone-700"
              >
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

