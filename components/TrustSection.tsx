export default function TrustSection() {
    const features = [
      { title: "Fixed Transparent Pricing", icon: "✔" },
      { title: "Meet & Greet Service", icon: "✔" },
      { title: "Flight Monitoring", icon: "✔" },
      { title: "60 Min Free Waiting", icon: "✔" },
      { title: "Professional Drivers", icon: "✔" },
    ];
  
    return (
      <section className="py-20 bg-gray-50 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Why Choose BTSCars?</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
              <div className="text-green-500 text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg">{f.title}</h3>
            </div>
          ))}
        </div>
      </section>
    );
  }