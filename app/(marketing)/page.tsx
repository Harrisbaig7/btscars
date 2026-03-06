"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Airports from "@/components/AirportsSection";
import Fleet from "@/components/FleetSection";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloating";

export default function MarketingPage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <Airports />
      <Fleet />
      <Reviews />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}