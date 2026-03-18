import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "La Terrasse Restaurant — Mahajanga, Madagascar",
  description: "Un moment d'exception au cœur de Mahajanga. Cuisine raffinée, ambiance chaleureuse.",
  keywords: "restaurant Mahajanga, La Terrasse Madagascar, gastronomie Madagascar",
  openGraph: {
    title: "La Terrasse Restaurant — Mahajanga, Madagascar",
    description: "Un moment d'exception au cœur de Mahajanga. Cuisine raffinée, ambiance chaleureuse.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}