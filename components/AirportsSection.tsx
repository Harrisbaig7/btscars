"use client";

import Image from "next/image";
import React from "react";

const airports = [
  { name: "Heathrow Airport", image: "/airports/heathrow.jpg" },
  { name: "Gatwick Airport", image: "/airports/gatwick.jpg" },
  { name: "London City Airport", image: "/airports/london-city.jpg" },
  { name: "Stansted Airport", image: "/airports/stansted.jpg" },
  { name: "Luton Airport", image: "/airports/luton.jpg" },
];

export default function Airports() {
  return (
    <section id="airports" className="section text-center bg-background">
      <h2 className="text-3xl font-bold mb-12">Airports We Cover</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {airports.map((a) => (
          <div key={a.name} className="card">
            <Image
              src={a.image}
              alt={a.name}
              width={400}
              height={160}
              className="w-full h-40 object-cover rounded-lg mb-4"
              priority
            />
            <p className="font-semibold">{a.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}