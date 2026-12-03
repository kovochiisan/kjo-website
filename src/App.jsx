import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  const [service, setService] = useState("");
  const requestQuote = (id = "") => {
    if (id) setService(id);
    const section = document.getElementById("contact");
    section?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    document.getElementById("quote-service")?.focus({ preventScroll: true });
  };
  return (
    <MotionConfig reducedMotion="user">
    <div className="App">
      <Navbar /> 
      <main id="main-content">
      <Header onQuote={requestQuote} />
      <Portfolio />
      <Services onQuote={requestQuote} />
      <About />
      <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;
