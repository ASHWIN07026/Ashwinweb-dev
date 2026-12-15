import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const trackCursor = (event) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.currentTarget.style.setProperty("--cursor-x", event.clientX + "px");
    event.currentTarget.style.setProperty("--cursor-y", event.clientY + "px");
  };

  const resetCursor = (event) => {
    event.currentTarget.style.setProperty("--cursor-x", "50vw");
    event.currentTarget.style.setProperty("--cursor-y", "36vh");
  };

  return (
    <div className="portfolio-shell" onPointerMove={trackCursor} onPointerLeave={resetCursor}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;