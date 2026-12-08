export interface SpecialtyItem {
  id: string;
  name: string;
  description: string;
  badge: string;
  image: string;
}

export interface NavigationLink {
  name: string;
  href: string;
}

export const RESTAURANT_INFO = {
  name: "شرقاوي السفارات",
  fullName: "مطعم شرقاوي السفارات",
  tagline: "في غيرنا ... لكن مفيش زينا",
  secondaryTagline: "طعم مش هتنساه",
  logoPath: "/logo.png",
  location: {
    city: "القاهرة - مدينة نصر",
    area: "حي السفارات",
    landmark: "بجوار محطة توتال إنرجيز (TotalEnergies)",
    fullAddress: "حي السفارات، مدينة نصر، القاهرة (بجوار محطة توتال إنرجيز)",
  },
  specialtiesList: [
    {
      id: "kebda",
      name: "كبدة بردة",
      description: "كبدة بلدي طازجة مقلية بالردة مع الخلطة الشرقاوية السرية",
      badge: "مافيهاش غلطة",
      image: "/images/kebda-dish.jpg",
    },
    {
      id: "mokh",
      name: "مخ بانيه",
      description: "قطع المخ المقرمشة بخلطة البانيه الخاصة، طازجة ومقرمشة",
      badge: "الأشهر في مدينة نصر",
      image: "/images/mokh-dish.jpg",
    },
    {
      id: "gambary",
      name: "جمبري مقلي",
      description: "جمبري جامبو مقلي مقرمش بتتبيلة خاصة شهية",
      badge: "ملك ملوك الجمبري",
      image: "/images/gambary-dish.jpg",
    },
    {
      id: "filet",
      name: "سمك فيليه",
      description: "شرائح فيليه سمك مقلية مقرمشة مع الخلطة والليمون",
      badge: "طعم خيالي",
      image: "/images/filet-dish.jpg",
    },
  ] as SpecialtyItem[],
  navLinks: [
    { name: "الرئيسية", href: "#hero" },
    { name: "تخصصاتنا", href: "#specialties" },
    { name: "خدمة التوصيل", href: "#delivery" },
    { name: "موقعنا", href: "#location" },
  ] as NavigationLink[],
  highlights: [
    {
      title: "أصالة الطعم المصري",
      desc: "وصفات تقليعية سرية وخلطات شرقية أصلية للجودة التي تستحقها.",
      icon: "UtensilsCrossed",
    },
    {
      title: "توصيل سريع",
      desc: "خدمة توصيل حارة وسريعة تغطي كافة مناطق مدينة نصر وحي السفارات.",
      icon: "Truck",
    },
    {
      title: "مكونات طازجة يومياً",
      desc: "نختار أجود أنواع الكبدة، المخ، والجمبري الطازج يومياً لضمان أعلى مستوى.",
      icon: "ShieldCheck",
    },
  ],
};
