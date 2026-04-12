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
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2">
            تابعينا
          </h2>
          <p className="text-stone-400 text-sm">شاركينا تجربتك وشوفي تجارب غيرك</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {platforms.map((p, i) => (
            <a
              key={i}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-stone-50 hover:bg-rose-50 border border-stone-100 hover:border-rose-200 rounded-2xl p-5 transition-all duration-200"
            >
              <div className={`w-14 h-14 ${p.bg} rounded-2xl flex items-center justify-center text-2xl shrink-0`}>
                {p.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-bold text-stone-800">{p.name}</span>
                  <span className="text-xs text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">{p.followers}</span>
                </div>
                <p className="text-xs text-stone-400 truncate">{p.description}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-300 group-hover:text-rose-400 transition-colors shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
