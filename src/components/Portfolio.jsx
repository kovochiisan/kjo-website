import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";

export default function Portfolio() {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8];

  const scrollY = useMotionValue(0);

  React.useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollY]);

  return (
    <section
      id="portfolio"
      className="py-24 bg-gradient-to-r from-gray-50 via-white to-gray-50 px-4 scroll-mt-24"
    >
      <div className="container mx-auto max-w-6xl text-center">
        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 text-gray-800"
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Our Portfolio
        </motion.h2>

        {/* Portfolio Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((img, idx) => {
            // Each image has its own parallax offset based on its index
            const imageY = useTransform(scrollY, [0, 500], [0, -20 - idx * 5]); // subtle staggered movement

            return (
              <motion.div
                key={idx}
                className="relative overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                style={{ y: imageY }}
              >
                <img
                  src={img}
                  alt={`Portfolio ${idx + 1}`}
                  className="w-full h-64 md:h-72 lg:h-80 object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30 opacity-0 hover:opacity-100 transition-opacity"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
