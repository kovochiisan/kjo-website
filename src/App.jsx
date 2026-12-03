import { useRef, useState } from "react";
import { blankLine, MAX_LINES } from "./lib/request.js";
import FAQ from "./components/FAQ";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";

export default function App() {
  const [lines,setLines] = useState(() => [blankLine(1)]);
  const nextKey = useRef(2);
  function addQuoteLine() {
    const key = nextKey.current++;
    setLines(previous => previous.length < MAX_LINES ? [...previous, blankLine(key)] : previous);
  }
  function requestQuote(id = "") {
    if (id) {
      const key = nextKey.current++;
      setLines(previous => {
        if (previous.some(line => line.service === id)) return previous;
        const empty = previous.find(line => !line.service);
        if (empty) return previous.map(line => line.key === empty.key ? {...line,service:id} : line);
        return previous.length < MAX_LINES ? [...previous,blankLine(key,id)] : previous;
      });
    }
    document.getElementById("contact")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    document.getElementById("quote-items-heading")?.focus({ preventScroll: true });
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
        <FAQ />
        <Contact lines={lines} setLines={setLines} onAddLine={addQuoteLine} />
      </main>
      <Footer />
    </MotionConfig>
  );
}
