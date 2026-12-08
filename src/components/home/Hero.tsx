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
  Clock,
} from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-dark-bg"
    >
      {/* Ambient background glows */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-brand-red/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-80 h-80 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Right Column: Hero Text Content (RTL first column) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-right space-y-6">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 bg-dark-surface/90 border border-brand-gold/30 px-4 py-1.5 rounded-full shadow-lg shadow-black/50 backdrop-blur-md animate-fade-in">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-amber-300">
                مطعم شرقاوي السفارات • مدينة نصر
              </span>
              <span className="text-gray-400 text-xs">|</span>
              <span className="text-xs text-gray-300 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-brand-gold" />
                توصيل سريع
              </span>
            </div>

            {/* Main Title & Slogan */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                {RESTAURANT_INFO.name}
                <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold gold-gradient-text">
                  {RESTAURANT_INFO.tagline}
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 font-medium max-w-2xl">
                أصل الكبدة بالردة والمخ البانيه المقرمش، مع أشهى أطباق الجمبري
                المقلي والفيليه الطازج بتتبيلتنا السرية المميزة.
              </p>
            </div>

            {/* Specialties Badges / Quick Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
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

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
              <a
                href="#specialties"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-red to-brand-red-dark hover:from-brand-red-dark hover:to-brand-red text-white font-bold text-base sm:text-lg px-8 py-3.5 rounded-xl shadow-xl shadow-brand-red/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>استكشف أشهر أطباقنا</span>
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>

              <a
                href="#location"
                className="w-full sm:w-auto bg-dark-card hover:bg-dark-surface border border-dark-border hover:border-brand-gold text-gray-200 hover:text-white font-semibold text-base px-6 py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-brand-gold" />
                <span>موقع الفرع بحي السفارات</span>
              </a>
            </div>

            {/* Feature Mini Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-dark-border/80 w-full">
              <div className="bg-dark-surface/60 border border-dark-border/60 p-3 sm:p-4 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-black text-amber-400">100%</div>
                <div className="text-xs text-gray-400 mt-1 font-medium">مكونات طازجة يومياً</div>
              </div>
              <div className="bg-dark-surface/60 border border-dark-border/60 p-3 sm:p-4 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-black text-amber-400">#1</div>
                <div className="text-xs text-gray-400 mt-1 font-medium">في مدينة نصر</div>
              </div>
              <div className="bg-dark-surface/60 border border-dark-border/60 p-3 sm:p-4 rounded-xl text-center">
                <div className="text-xl sm:text-2xl font-black text-amber-400">سريع</div>
                <div className="text-xs text-gray-400 mt-1 font-medium">توصيل حار ومقرمش</div>
              </div>
            </div>
          </div>

          {/* Left Column: Visual Showcase (Food & Storefront) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-red via-brand-gold to-brand-blue rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500"></div>

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden bg-dark-card border-2 border-dark-border shadow-2xl">
                <div className="relative h-[340px] sm:h-[420px] w-full">
                  <Image
                    src="/images/hero-feast.jpg"
                    alt="سفرة شرقاوي السفارات الشهيرة"
                    fill
                    priority
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/30" />
                </div>

                {/* Floating Bottom Card: Restaurant Storefront & Slogan */}
                <div className="p-4 bg-dark-surface/95 backdrop-blur-md border-t border-dark-border">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-brand-gold flex-shrink-0 bg-white">
                      <Image
                        src={RESTAURANT_INFO.logoPath}
                        alt={RESTAURANT_INFO.name}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">
                        مطعم شرقاوي السفارات
                      </h4>
                      <p className="text-xs text-amber-400 font-semibold truncate">
                        « {RESTAURANT_INFO.secondaryTagline} »
                      </p>
                    </div>
                    <div className="text-left flex-shrink-0">
                      <span className="inline-block bg-brand-red/20 text-red-400 text-xs px-2.5 py-1 rounded-md font-bold border border-brand-red/30">
                        حي السفارات
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Delivery Badge */}
              <div className="absolute -bottom-5 -right-3 sm:-right-6 bg-dark-bg/95 border-2 border-brand-gold p-3 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/20 flex items-center justify-center text-amber-400">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">الدليفري مسيطر</div>
                  <div className="text-[11px] text-amber-400 font-medium">على كل مدينة نصر</div>
                </div>
              </div>

              {/* Floating Quality Seal */}
              <div className="absolute -top-4 -left-3 sm:-left-6 bg-dark-bg/95 border-2 border-brand-red p-2.5 rounded-2xl shadow-2xl backdrop-blur-md flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-red/20 flex items-center justify-center text-red-400">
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
