import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sharqawy-safarat.com"),
  title: "مطعم شرقاوي السفارات | كبدة • مخ • جمبري • فيليه - مدينة نصر",
  description: "الموقع الرسمي لمطعم شرقاوي السفارات بمدينة نصر. أشهى أطباق الكبدة بالردة، المخ البانيه، الجمبري المقلي وسمك الفيليه. في غيرنا ... لكن مفيش زينا!",
  keywords: ["شرقاوي السفارات", "مطعم شرقاوي", "كبدة ومخ مدينة نصر", "حي السفارات", "كبدة بالردة", "مخ بانيه", "جمبري مقلي"],
  openGraph: {
    title: "مطعم شرقاوي السفارات | كبدة • مخ • جمبري • فيليه",
    description: "في غيرنا ... لكن مفيش زينا! أشهى كبدة ومخ وجمبري وفيليه في مدينة نصر.",
    images: ["/logo.png"],
    locale: "ar_EG",
    type: "website",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} dark`}>
      <body className="bg-dark-bg text-gray-100 font-cairo antialiased selection:bg-brand-red selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
