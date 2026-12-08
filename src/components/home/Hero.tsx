"use client";

import React from "react";
import Image from "next/image";
import { RESTAURANT_INFO } from "@/constants/restaurant-info";
import { Badge } from "@/components/ui/Badge";
import {
  MapPin,
  Flame,
  Award,
  ChevronLeft,
  Truck,
  Sparkles,
  Utensils,
} from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-20 pb-12 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-dark-bg"
    >
      {/* Ambient background glows */}
      <div className="absolute top-10 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-brand-red/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-60 sm:w-80 h-60 sm:h-80 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-right space-y-4 sm:space-y-6">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 bg-dark-surface/90 border border-brand-gold/30 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full shadow-md backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-amber-300">
                حي السفارات • مدينة نصر
              </span>
              <span className="hidden sm:inline text-gray-400 text-xs">|</span>
              <span className="hidden sm:inline-flex text-xs text-gray-300 items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-brand-gold" />
                توصيل سريع
              </span>
            </div>

            {/* Main Title & Slogan */}
            <div className="space-y-2 sm:space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                {RESTAURANT_INFO.name}
                <span className="block mt-1 sm:mt-2 text-xl sm:text-3xl lg:text-4xl font-extrabold gold-gradient-text">
                  {RESTAURANT_INFO.tagline}
                </span>
              </h1>
              <p className="text-sm sm:text-lg lg:text-xl text-gray-300 font-medium max-w-2xl leading-relaxed">
                أصل الكبدة بالردة والمخ البانيه المقرمش، مع أشهى أطباق الجمبري
                المقلي والفيليه الطازج بتتبيلتنا السرية.
              </p>
            </div>

            {/* Specialties Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 pt-0.5">
              {/* Desktop view badges */}
              <div className="hidden sm:flex flex-wrap gap-2">
                <Badge variant="gold" size="md" icon={<Flame className="w-4 h-4" />}>
                  كبدة بردة مافيهاش غلطة
                </Badge>
                <Badge variant="blue" size="md" icon={<Sparkles className="w-4 h-4" />}>
                  مخ بانيه مقرمش
                </Badge>
                <Badge variant="red" size="md" icon={<Award className="w-4 h-4" />}>
                  ملك ملوك الجمبري
                </Badge>
                <Badge variant="neutral" size="md" icon={<Utensils className="w-4 h-4" />}>
                  فيليه سمك مقلي
                </Badge>
              </div>

              {/* Mobile compact badges */}
              <div className="flex sm:hidden flex-wrap justify-center gap-1.5">
                <Badge variant="gold" size="sm">كبدة بردة</Badge>
                <Badge variant="blue" size="sm">مخ بانيه</Badge>
                <Badge variant="red" size="sm">جمبري مقلي</Badge>
                <Badge variant="neutral" size="sm">فيليه سمك</Badge>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-2 sm:pt-4 w-full sm:w-auto">
              <a
                href="#specialties"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-red to-brand-red-dark hover:from-brand-red-dark hover:to-brand-red text-white font-bold text-sm sm:text-lg px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl shadow-lg shadow-brand-red/30 transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>استكشف أطباقنا الشهيرة</span>
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
              </a>

              <a
                href="#location"
                className="w-full sm:w-auto bg-dark-card hover:bg-dark-surface border border-dark-border hover:border-brand-gold text-gray-300 hover:text-white font-medium text-xs sm:text-base px-5 py-2.5 sm:py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-gold" />
                <span>موقع الفرع بحي السفارات</span>
              </a>
            </div>

            {/* Feature Mini Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 sm:pt-6 border-t border-dark-border/80 w-full">
              <div className="bg-dark-surface/60 border border-dark-border/60 p-2 sm:p-4 rounded-xl text-center">
                <div className="text-base sm:text-2xl font-black text-amber-400">100%</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 font-medium">طازج يومياً</div>
              </div>
              <div className="bg-dark-surface/60 border border-dark-border/60 p-2 sm:p-4 rounded-xl text-center">
                <div className="text-base sm:text-2xl font-black text-amber-400">#1</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 font-medium">في مدينة نصر</div>
              </div>
              <div className="bg-dark-surface/60 border border-dark-border/60 p-2 sm:p-4 rounded-xl text-center">
                <div className="text-base sm:text-2xl font-black text-amber-400">توصيل</div>
                <div className="text-[10px] sm:text-xs text-gray-400 mt-0.5 font-medium">سريع ومقرمش</div>
              </div>
            </div>
          </div>

          {/* Visual Showcase (Food & Storefront) */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-red via-brand-gold to-brand-blue rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500"></div>

              {/* Main Image Container */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-dark-card border border-dark-border sm:border-2 shadow-2xl">
                <div className="relative h-[250px] sm:h-[420px] w-full">
                  <Image
                    src="/images/hero-feast.jpg"
                    alt="سفرة شرقاوي السفارات الشهيرة"
                    fill
                    priority
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/20" />
                </div>

                {/* Bottom Card: Restaurant Storefront & Slogan */}
                <div className="p-3 sm:p-4 bg-dark-surface/95 backdrop-blur-md border-t border-dark-border">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="relative w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl overflow-hidden border border-brand-gold flex-shrink-0 bg-white">
                      <Image
                        src={RESTAURANT_INFO.logoPath}
                        alt={RESTAURANT_INFO.name}
                        fill
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div className="flex-1 min-w-0 text-right">
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                        مطعم شرقاوي السفارات
                      </h4>
                      <p className="text-[11px] sm:text-xs text-amber-400 font-semibold truncate">
                        « {RESTAURANT_INFO.secondaryTagline} »
                      </p>
                    </div>
                    <div className="text-left flex-shrink-0">
                      <span className="inline-block bg-brand-red/20 text-red-400 text-[10px] sm:text-xs px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md font-bold border border-brand-red/30">
                        حي السفارات
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Delivery Badge - Desktop / tablet preferred */}
              <div className="hidden sm:flex absolute -bottom-4 -right-4 bg-dark-bg/95 border-2 border-brand-gold p-2.5 rounded-2xl shadow-2xl backdrop-blur-md items-center gap-2.5 animate-pulse">
                <div className="w-9 h-9 rounded-xl bg-brand-gold/20 flex items-center justify-center text-amber-400">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">الدليفري مسيطر</div>
                  <div className="text-[11px] text-amber-400 font-medium">مدينة نصر</div>
                </div>
              </div>

              {/* Floating Quality Seal - Desktop / tablet preferred */}
              <div className="hidden sm:flex absolute -top-4 -left-4 bg-dark-bg/95 border-2 border-brand-red p-2 rounded-2xl shadow-2xl backdrop-blur-md items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-brand-red/20 flex items-center justify-center text-red-400">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white">سر الصنعة الشرقاوية</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
