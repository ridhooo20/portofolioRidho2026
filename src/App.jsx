import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/index.jsx";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Certificate from "./sections/Certificates";
import IntroLoader from "./components/IntroLoader";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <CustomCursor />
      <IntroLoader />

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Certificate />
      <Footer />
    </>
  );
}

export default App;
