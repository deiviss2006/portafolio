import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import GalaxyBackground from "./components/GalaxyBackground";
import Preloader from "./components/Preloader";
import WarpOverlay from "./components/WarpOverlay";
import SectionTransition from "./components/SectionTransition";
import SectionDivider from "./components/SectionDivider";
import { triggerWarp } from "./lib/warp";

function App() {
  // Cualquier enlace interno (#seccion) dispara el salto warp de la galaxia.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (href && href.length > 1) triggerWarp();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <GalaxyBackground />
      <Preloader />
      <WarpOverlay />
      <ScrollProgress />
      <Navbar />

      <div className="relative z-10">
        <main>
          <Hero />

          <SectionDivider />
          <SectionTransition>
            <About />
          </SectionTransition>

          <SectionDivider />
          <SectionTransition>
            <Skills />
          </SectionTransition>

          <SectionDivider />
          <SectionTransition>
            <Experience />
          </SectionTransition>

          <SectionDivider />
          <SectionTransition>
            <Projects />
          </SectionTransition>

          <SectionDivider />
          <SectionTransition>
            <Contact />
          </SectionTransition>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
