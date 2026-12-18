import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Booth from "@/components/sections/Booth";
import Platform from "@/components/sections/Platform";
import Kavach from "@/components/sections/Kavach";
import WhitePaper from "@/components/sections/WhitePaper";
import Meet from "@/components/sections/Meet";
import Updates from "@/components/sections/Updates";
import Footer from "@/components/sections/Footer";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Booth />
        <Platform />
        {/* <Kavach /> */}
        <WhitePaper />
        <Meet />
        <Updates />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
