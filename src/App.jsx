import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="App">
      <Navbar /> 
      <main id="main-content">
      <Header />
      <Portfolio />
      <Services />
      <About />
      <Contact />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;
