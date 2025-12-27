import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { Gallery } from "@/components/sections/gallery";
import { About } from "@/components/sections/about";
import { Menu } from "@/components/sections/menu";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Location } from "@/components/sections/location";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div id="home">
        <Hero />
      </div>
      <Trust />
      <div id="gallery">
        <Gallery />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="menu">
        <Menu />
      </div>
      <WhyChooseUs />
      <Location />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
