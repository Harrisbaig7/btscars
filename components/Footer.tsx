export default function Footer() {
    return (
      <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6 md:flex justify-between items-start">
          <div>
            <h3 className="text-white font-bold text-2xl mb-3">BTSCars</h3>
            <p>Premium London Airport Transfers</p>
            <p>Phone: +44 7000 000000</p>
          </div>
          <div className="mt-6 md:mt-0">
            <h4 className="font-semibold text-lg mb-3">Links</h4>
            <ul className="space-y-2">
              <li><a href="#airports" className="hover:text-white transition">Airports</a></li>
              <li><a href="#fleet" className="hover:text-white transition">Fleet</a></li>
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
        </div>
      </footer>
    );
  }