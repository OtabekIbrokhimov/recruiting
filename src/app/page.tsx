import { About } from "@/components/About";
import { Companies } from "@/components/Companies";
import { Contact } from "@/components/Contact";
import { Drivers } from "@/components/Drivers";
import { EquipmentStrip } from "@/components/EquipmentStrip";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LaneStory } from "@/components/LaneStory";
import { RouteMap } from "@/components/RouteMap";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <EquipmentStrip />
        <Companies />
        <LaneStory />
        <RouteMap />
        <Drivers />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
