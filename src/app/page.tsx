import { About } from "@/components/About";
import { Companies } from "@/components/Companies";
import { Contact } from "@/components/Contact";
import { Drivers } from "@/components/Drivers";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Companies />
        <Drivers />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
