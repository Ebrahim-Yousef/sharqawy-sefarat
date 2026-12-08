import React from "react";
import Image from "next/image";
import { RESTAURANT_INFO } from "@/constants/restaurant-info";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, Utensils } from "lucide-react";

export const SpecialtiesPreview: React.FC = () => {
  return (
    <section id="specialties" className="py-20 bg-dark-surface/50 relative border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>تخصصات شرقاوي السفارات</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            أصل الطعم على أصوله
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            أربعة أركان أساسية صنعت اسمنا وشهرتنا في مدينة نصر؛ بجودة لا تتغير وطعم لا يُنسى.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESTAURANT_INFO.specialtiesList.map((item) => (
            <div
              key={item.id}
              className="bg-dark-card rounded-2xl overflow-hidden border border-dark-border hover:border-brand-gold/60 transition-all duration-300 group hover:-translate-y-1 shadow-lg shadow-black/40 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden bg-black">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 right-3">
                  <Badge variant="gold" size="sm">
                    {item.badge}
                  </Badge>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-dark-border/60 flex items-center justify-between text-xs text-amber-400/90 font-semibold">
                  <span className="flex items-center gap-1">
                    <Utensils className="w-3.5 h-3.5" />
                    <span>طازج يومياً</span>
                  </span>
                  <span>بالخلطة الخاصة</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
