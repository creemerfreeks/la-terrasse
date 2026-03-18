import Hero from "@/components/Hero";
import Valeurs from "@/components/Valeurs";
import PlatsVedettes from "@/components/PlatsVedettes";
import Galerie from "@/components/Galerie";
import Reservation from "@/components/Reservation";
import HorairesContact from "@/components/HorairesContact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Valeurs />
      <PlatsVedettes />
      <Galerie />
      <Reservation />
      <HorairesContact />
    </main>
  );
}