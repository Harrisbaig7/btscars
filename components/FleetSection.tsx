"use client";

import Image from "next/image";
import React from "react";

const fleet = [
  { name: "Mercedes E-Class", capacity: "4 passengers", luggage: "3 bags", image: "/fleet/mercedes-e.jpg" },
  { name: "BMW 5 Series", capacity: "4 passengers", luggage: "3 bags", image: "/fleet/bmw-5.jpg" },
  { name: "VW Transporter", capacity: "6 passengers", luggage: "6 bags", image: "/fleet/vw-transporter.jpg" },
  { name: "Mercedes V-Class", capacity: "7 passengers", luggage: "7 bags", image: "/fleet/mercedes-v.jpg" },
];

export default function Fleet() {
  return (
    <section id="fleet" className="section text-center">
      <h2 className="text-3xl font-bold mb-12">Our Fleet</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {fleet.map((f) => (
          <div key={f.name} className="card">
            <Image
              src={f.image}
              alt={f.name}
              width={400}
              height={200}
              className="rounded-lg mb-4 object-cover"
              priority
            />
            <h3 className="font-bold mb-2">{f.name}</h3>
            <p>{f.capacity}</p>
            <p>{f.luggage}</p>
          </div>
        ))}
      </div>
    </section>
  );
}