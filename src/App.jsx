import Navbar from "./components/Navbar";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";
import CursorFx from "./components/CursorFx";
import MagneticFx from "./components/MagneticFx";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Blog from "./components/Blog";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <CursorFx />
      <MagneticFx />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
