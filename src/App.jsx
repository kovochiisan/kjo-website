import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";

export default function App() {
  const [service, setService] = useState("");
  function requestQuote(id = "") {
    if (id) setService(id);
    document.getElementById("contact")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    document.getElementById("quote-service")?.focus({ preventScroll: true });
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onQuote={requestQuote} />
      <main id="main-content">
        <Header onQuote={requestQuote} />
        <Services onQuote={requestQuote} />
        <Portfolio />
        <About />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </MotionConfig>
  );
}
