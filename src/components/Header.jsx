import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Header({ onQuote }) {
  // Motion value for scroll
  const scrollY = useMotionValue(0);

  React.useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollY]);

  // Parallax transforms
  const titleY = useTransform(scrollY, [0, 300], [0, -50]); // moves title up
  const subtitleY = useTransform(scrollY, [0, 300], [0, -30]); // moves subtitle up slightly
  const buttonY = useTransform(scrollY, [0, 300], [0, -20]); // moves button up slightly
  const svgY = useTransform(scrollY, [0, 300], [0, 40]); // wavy divider moves down for depth

  return (
    <header
      id="home"
      className="relative bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 text-white scroll-mt-24 overflow-hidden"
    >
      <div className="container mx-auto text-center py-32 px-4 relative z-10">
        {/* Animated Title with Parallax */}
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-6"
          style={{ y: titleY }}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          KJO Prints & Advertising Solutions
        </motion.h1>

        {/* Animated Subtitle with Parallax */}
        <motion.p
          className="text-lg md:text-2xl mb-8"
          style={{ y: subtitleY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
        >
          Quality Printing & Advertising Services in Cebu City
        </motion.p>

        {/* Call-to-Action Button with Parallax */}
        <motion.a
          href="https://www.facebook.com/kjoprintsandadvertisingsolutions"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          style={{ y: buttonY }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
        >
          Visit Our Facebook Page
        </motion.a>
        <motion.button type="button" onClick={() => onQuote()} className="inline-block ml-0 sm:ml-3 mt-3 border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/15 transition" style={{ y: buttonY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}>Request a Quotation</motion.button>
      </div>

      {/* Decorative Wavy Divider with Parallax */}
      <motion.div
        className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0"
        style={{ y: svgY }}
      >
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-32"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffffff"
            d="M0,160 C360,320 1080,0 1440,160 L1440,320 L0,320 Z"
          ></path>
        </svg>
      </motion.div>
    </header>
  );
}
