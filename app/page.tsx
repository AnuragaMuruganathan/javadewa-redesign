import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Instructor from "@/components/Instructor";
import Journal from "@/components/Journal";
import Motion from "@/components/Motion";
import Nav from "@/components/Nav";
import PranaMeditation from "@/components/PranaMeditation";
import RetreatSpread from "@/components/RetreatSpread";
import Stories from "@/components/Stories";
import YogaBento from "@/components/YogaBento";
import { retreats } from "@/content/site";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="pt-[var(--nav-h)] outline-none">
        <Hero />
        <About />
        <RetreatSpread id="retreats" retreat={retreats[0]} />
        <RetreatSpread id="sacred-alchemy" retreat={retreats[1]} flip dark />
        <PranaMeditation />
        <YogaBento />
        <Instructor />
        <Stories />
        <Journal />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
