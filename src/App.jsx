import Nav from "./components/Navbar/Nav";
import Slider from "./Slider";
import About from "./About";
import Services from "./Services";
import Project from "./Project";
import RESUME from "./RESUME";
import Contact from "./Contact";      // ✅ add this
import Footer from "./FOOTER";

import ScrollSection from "./components/ScrollSection";
import ScrollProgress from "./components/ScrollProgress";

function App() {
  return (
    <>
      <ScrollProgress />
      <Nav />

      <ScrollSection id="home">
        <Slider />
      </ScrollSection>

      <ScrollSection id="about">
        <About />
      </ScrollSection>

      <ScrollSection id="services">
        <Services />
      </ScrollSection>

      <ScrollSection id="projects">
        <Project />
      </ScrollSection>

      <ScrollSection id="resume">
        <RESUME />
      </ScrollSection>

      {/* ✅ Contact section here */}
      <ScrollSection id="contact">
        <Contact />
      </ScrollSection>

      <ScrollSection id="footer">
        <Footer />
      </ScrollSection>
    </>
  );
}

export default App;