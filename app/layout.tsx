import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "London Airport Transfers | BTSCars",
  description:
    "Premium airport transfers in London. Heathrow, Gatwick, Stansted, Luton & London City Airport. Book via WhatsApp now!",
  keywords: [
    "London airport transfer",
    "Heathrow taxi",
    "Gatwick airport transfer",
    "Stansted taxi",
    "Luton airport transfer",
  ],
  openGraph: {
    title: "BTSCars - Premium London Airport Transfers",
    description:
      "Fixed price airport transfers across London with professional drivers.",
    url: "https://btscars.co.uk",
    siteName: "BTSCars",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}