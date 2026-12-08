import React from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { SpecialtiesPreview } from "@/components/home/SpecialtiesPreview";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <SpecialtiesPreview />
      </main>
      <Footer />
    </div>
  );
}
