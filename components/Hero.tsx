"use client";

import Image from "next/image";
import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="section bg-background flex flex-col md:flex-row items-center md:justify-between"
    >
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Premium London Airport Transfers
        </h1>
        <p className="text-secondary mb-8 text-lg">
          Fixed Prices • Professional Drivers • 24/7 Service • Executive Vehicles
        </p>
        <div className="flex gap-4">
          <a href="https://wa.me/447000000000" className="button-primary">
            WhatsApp Us
          </a>
          <a
            href="#airports"
            className="button-primary"
            style={{
              backgroundColor: "transparent",
              color: "var(--foreground)",
              border: "2px solid var(--primary)",
            }}
          >
            View Airports
          </a>
        </div>
      </div>
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <Image
          src="/hero-car.jpg"
          alt="Luxury Car Transfer"
          width={800}
          height={800}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-xl shadow-lg object-contain"
          priority
        />
      </div>
    </section>
  );
}