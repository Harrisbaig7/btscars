"use client";

import React from "react";

const features = [
  "Fixed Transparent Pricing",
  "Meet & Greet Service",
  "Flight Monitoring",
  "60 Min Free Waiting",
  "Professional Drivers",
  "Online Booking Coming Soon",
];

export default function Features() {
  return (
    <section id="about" className="section text-center">
      <h2 className="text-3xl font-bold mb-12">Why Choose BTSCars?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((f) => (
          <div key={f} className="card">
            <span className="text-2xl mb-2 block">✔</span>
            <p>{f}</p>
          </div>
        ))}
      </div>
    </section>
  );
}