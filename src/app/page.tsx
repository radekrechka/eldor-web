import { About } from "@/components/About";
import { ClosurePopup } from "@/components/ClosurePopup";
import { ConstructionSupply } from "@/components/ConstructionSupply";
import { Contact } from "@/components/Contact";
import { CurrentOffer } from "@/components/CurrentOffer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Sortiment } from "@/components/Sortiment";
import { TargetGroups } from "@/components/TargetGroups";
import { TopBar } from "@/components/TopBar";

export default function Home() {
  return (
    <>
      <ClosurePopup />
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Sortiment />
        <TargetGroups />
        <ConstructionSupply />
        <CurrentOffer />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
