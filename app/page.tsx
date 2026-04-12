"use client";

import { useState, useEffect, useRef } from "react";
import { ShoppingBag, Menu, X, MessageCircle, Home as HomeIcon } from "lucide-react";
import { HeroSection } from "./components/home/HeroSection";
import { TrustBadges } from "./components/home/TrustBadges";
import { BenefitsSection } from "./components/home/BenefitsSection";
import { HowToUseSection } from "./components/home/HowToUseSection";
import { TestimonialsSection } from "./components/home/TestimonialsSection";
import { SocialMediaSection } from "./components/home/SocialMediaSection";
import { FAQSection } from "./components/home/FAQSection";
import { OrderWizard } from "./components/order/OrderWizard";
import { CountdownTimer } from "./components/CountdownTimer";
import { RecentPurchasesToast } from "./components/RecentPurchasesToast";

export default function Home() {
  const [showSticky, setShowSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const orderSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setShowSticky(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToOrder = () => {
    orderSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <CountdownTimer />
      <RecentPurchasesToast />

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-100">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">س</span>
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800 leading-none">سندرين</p>
              <p className="text-[9px] text-stone-400 tracking-widest">BEAUTY</p>
            </div>
          </div>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-7">
            {[
              { href: '#benefits', label: 'المميزات' },
              { href: '#reviews', label: 'التقييمات' },
              { href: '#faq', label: 'الأسئلة' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-stone-500 hover:text-stone-800 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollToOrder}
              className="hidden sm:flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>اطلبي</span>
            </button>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center text-stone-500"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="القائمة"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-100 bg-white px-4 py-4 flex flex-col gap-3">
            <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="text-sm text-stone-600 py-1">المميزات</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-sm text-stone-600 py-1">التقييمات</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-sm text-stone-600 py-1">الأسئلة</a>
            <button
              onClick={scrollToOrder}
              className="bg-rose-500 text-white font-semibold py-2.5 rounded-lg text-sm mt-1"
            >
              اطلبي الآن
            </button>
          </div>
        )}
      </header>

      {/* SECTIONS */}
      <HeroSection onScrollToOrder={scrollToOrder} />
      <TrustBadges />

      <div id="benefits">
        <BenefitsSection />
      </div>

      <HowToUseSection />

      <div id="reviews">
        <TestimonialsSection />
      </div>

      <SocialMediaSection />

      <div id="faq">
        <FAQSection />
      </div>

      <div ref={orderSectionRef}>
        <OrderWizard />
      </div>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-10 pb-24 md:pb-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-rose-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold">س</span>
                </div>
                <span className="font-bold text-white">سندرين بيوتي</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-500">
                متجر متخصص في منتجات العناية بالبشرة الطبيعية بأفضل الأسعار.
              </p>
            </div>

            <div>
              <p className="font-semibold text-white text-sm mb-3">روابط سريعة</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#benefits" className="hover:text-rose-400 transition-colors">المميزات</a></li>
                <li><a href="#reviews" className="hover:text-rose-400 transition-colors">التقييمات</a></li>
                <li><a href="#faq" className="hover:text-rose-400 transition-colors">الأسئلة الشائعة</a></li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white text-sm mb-3">تواصلي معنا</p>
              <a
                href="https://wa.me/201035253389"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>واتساب</span>
              </a>
              <p className="text-xs text-stone-600 mt-2">9 صباحاً – 11 مساءً</p>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-6 text-center">
            <p className="text-xs text-stone-600">© 2026 سندرين بيوتي · جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>

      {/* BOTTOM NAV - mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-100 md:hidden z-50 h-16 flex items-center justify-around">
        <a href="#" className="flex flex-col items-center gap-1 text-rose-500">
          <HomeIcon className="w-5 h-5" />
          <span className="text-[10px]">الرئيسية</span>
        </a>
        <button onClick={scrollToOrder} className="flex flex-col items-center gap-1 text-stone-400">
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px]">اطلبي</span>
        </button>
        <a href="https://wa.me/201035253389" className="flex flex-col items-center gap-1 text-stone-400">
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px]">واتساب</span>
        </a>
      </nav>

      {/* STICKY CTA - mobile */}
      <div
        className={`fixed bottom-20 left-4 right-4 z-40 md:hidden transition-all duration-300 ${showSticky ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
          }`}
      >
        <button
          onClick={scrollToOrder}
          className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-rose-200 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
          aria-label="اطلبي الآن"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>اطلبي الآن · 360 ج.م</span>
        </button>
      </div>
    </div>
  );
}
