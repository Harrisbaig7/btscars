"use client";

import React from "react";

const reviews = [
  { text: "Excellent service! Professional drivers and easy communication via WhatsApp.", name: "John D." },
  { text: "Reliable, on-time, and comfortable ride from Heathrow Airport.", name: "Sarah K." },
];

export default function Reviews() {
  return (
    <section className="section bg-background text-center">
      <h2 className="text-3xl font-bold mb-12">Customer Reviews</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
        {reviews.map((r, idx) => (
          <div key={idx} className="card">
            <p className="text-secondary">"{r.text}"</p>
            <p className="mt-2 font-bold">- {r.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}