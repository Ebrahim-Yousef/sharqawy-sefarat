"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { RESTAURANT_INFO } from "@/constants/restaurant-info";
import { Menu, X, MapPin, Sparkles } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-dark-bg/95 backdrop-blur-md py-2.5 sm:py-3 border-b border-dark-border shadow-xl shadow-black/40"
          : "bg-gradient-to-b from-dark-bg/95 via-dark-bg/70 to-transparent py-3 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Identity */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group focus:outline-none rounded-xl p-0.5"
          >
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white p-0.5 border-2 border-brand-gold shadow-md shadow-brand-gold/20 group-hover:scale-105 transition-transform duration-300">
              <Image
                src={RESTAURANT_INFO.logoPath}
                alt={RESTAURANT_INFO.fullName}
                fill
                priority
                className="object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-xl font-black text-white tracking-wide group-hover:text-brand-gold transition-colors">
                {RESTAURANT_INFO.name}
              </span>
              <span className="hidden sm:flex text-xs text-amber-400 font-semibold items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                كبدة • مخ • جمبري • فيليه
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-dark-surface/80 border border-dark-border/80 px-4 py-1.5 rounded-full backdrop-blur-md">
            {RESTAURANT_INFO.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-dark-card rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-300 bg-dark-card/60 px-3 py-1.5 rounded-lg border border-dark-border">
              <MapPin className="w-3.5 h-3.5 text-brand-red animate-bounce" />
              <span>{RESTAURANT_INFO.location.area}</span>
              <span
                className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
                title="مفتوح لاستقبال طلباتكم"
              />
            </div>

            <a
              href="#specialties"
              className="bg-brand-red hover:bg-brand-red-dark text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-brand-red/30 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>استكشف القائمة</span>
            </a>
          </div>

          {/* Mobile Actions & Menu Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#specialties"
              className="bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md shadow-brand-red/20 active:scale-95 transition-transform"
            >
              القائمة
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-gray-300 hover:text-white bg-dark-surface border border-dark-border rounded-lg focus:outline-none"
              aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-dark-surface/98 backdrop-blur-xl border-b border-dark-border px-4 pt-3 pb-5 mt-2 space-y-3 transition-all animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-1">
            {RESTAURANT_INFO.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 text-sm font-medium text-gray-200 hover:text-brand-gold hover:bg-dark-card rounded-lg transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-dark-border/80 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-gray-300 bg-dark-card/80 p-2.5 rounded-lg border border-dark-border">
              <div className="flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                <span className="truncate">{RESTAURANT_INFO.location.area}</span>
              </div>
              <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                مفتوح
              </span>
            </div>

            <a
              href="#specialties"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-brand-red hover:bg-brand-red-dark text-white font-bold py-2.5 rounded-lg shadow-md shadow-brand-red/30 transition-all text-xs"
            >
              استكشف أشهى الأطباق
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
