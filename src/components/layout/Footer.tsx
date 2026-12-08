import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RESTAURANT_INFO } from "@/constants/restaurant-info";
import {
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
  ChevronLeft,
} from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = 2026;

  return (
    <footer
      id="location"
      className="bg-dark-surface border-t border-dark-border relative overflow-hidden text-gray-300"
    >
      {/* Background radial accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-dark-border">
          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-5 text-right">
            <div className="flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-full overflow-hidden bg-white p-1 border-2 border-brand-gold shadow-md">
                <Image
                  src={RESTAURANT_INFO.logoPath}
                  alt={RESTAURANT_INFO.fullName}
                  fill
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-white">
                  {RESTAURANT_INFO.fullName}
                </h3>
                <p className="text-xs text-amber-400 font-bold">
                  {RESTAURANT_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-md">
              وجهتكم الأولى لأشهى مأكولات الكبدة البلدي بالردة والمخ البانيه المقرمش،
              إلى جانب أطباق الجمبري والأسماك الفيليه الطازجة يومياً في قلب مدينة
              نصر.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-amber-300">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>طعم مش هتنساه • جودة لا تضاهى • خدمة سريعة</span>
            </div>
          </div>

          {/* Col 2: Quick Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-right">
            <h4 className="text-base font-bold text-white border-r-2 border-brand-gold pr-2">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5 text-sm">
              {RESTAURANT_INFO.navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-gold transition-colors inline-flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Location & Serving Areas (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-right">
            <h4 className="text-base font-bold text-white border-r-2 border-brand-red pr-2">
              موقع الفرع وخدمة التوصيل
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 bg-dark-card/60 p-3 rounded-xl border border-dark-border">
                <MapPin className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">فرع حي السفارات</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {RESTAURANT_INFO.location.fullAddress}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-dark-card/60 p-3 rounded-xl border border-dark-border">
                <Truck className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">نطاق التوصيل</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    تغطية كاملة لحي السفارات ومختلف أنحاء مدينة نصر
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            جميع الحقوق محفوظة © {currentYear} {RESTAURANT_INFO.fullName}.
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <span>صُنع بإتقان وشغف للطعم الأصيل</span>
            <Heart className="w-3.5 h-3.5 text-brand-red fill-brand-red" />
          </div>
        </div>
      </div>
    </footer>
  );
};
