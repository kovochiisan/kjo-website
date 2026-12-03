import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/Logo.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const menuButton = useRef(null);
  const frame = useRef(0);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Portfolio", id: "portfolio" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const update = () => {
      frame.current = 0;
      setScrolled(window.scrollY > 50);
      const sections = ["home", "portfolio", "services", "about", "contact"];
      let next = "home";
      for (const id of sections) {
        if (document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.35) next = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) next = "contact";
      setActive(next);
    };
    const handleScroll = () => { if (!frame.current) frame.current = requestAnimationFrame(update); };
    const onEscape = (event) => {
      if (event.key === "Escape" && menuButton.current?.getAttribute("aria-expanded") === "true") {
        setIsOpen(false);
        menuButton.current.focus();
      }
    };
    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    document.addEventListener("keydown", onEscape);
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;

  setIsOpen(false); // close menu first

  section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
};


  return (
    <motion.nav
      aria-label="Main navigation"
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 shadow-lg"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <button
          type="button"
          aria-label="KJO home"
          className="flex items-center space-x-3 cursor-pointer text-left min-w-0"
          onClick={() => scrollToSection("home")}
        >
          <img src={logo} alt="KJO Logo" className="h-10 w-10 rounded-full" />
          <span className="text-sm sm:text-xl md:text-2xl font-bold text-white">
            KJO Prints and Advertising Solutions
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex space-x-6 text-white font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                aria-current={active === link.id ? "location" : undefined}
                onClick={() => scrollToSection(link.id)}
                className="hover:text-yellow-300 transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          ref={menuButton}
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls={isOpen ? "kjo-mobile-nav" : undefined}
          className="lg:hidden text-white text-2xl shrink-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="kjo-mobile-nav"
            className="lg:hidden bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <ul className="flex flex-col px-6 py-4 space-y-3 text-white">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                aria-current={active === link.id ? "location" : undefined}
                onClick={() => scrollToSection(link.id)}
                    className="hover:text-yellow-300 text-left w-full"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
