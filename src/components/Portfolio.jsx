import { useEffect, useRef, useState } from "react";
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
  const [selected, setSelected] = useState(0);
  const dialog = useRef(null);
  const opener = useRef(null);
  const openImage = (index, event) => {
    opener.current = event.currentTarget;
    setSelected(index);
    dialog.current?.showModal();
  };
  const move = (direction) => setSelected(index => (index + direction + images.length) % images.length);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollY]);

  return (
    <section
      id="portfolio"
      className="py-24 bg-white px-4 scroll-mt-24"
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

        <p className="text-gray-600 mb-8 -mt-6">Select any sample for a larger view.</p>
        {/* Portfolio Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((img, idx) => (
            <PortfolioImage key={img} img={img} index={idx} scrollY={scrollY} onOpen={openImage} />
          ))}
        </div>
        <dialog ref={dialog} aria-labelledby="gallery-title" className="fixed inset-0 m-auto max-h-[95dvh] w-[min(94vw,900px)] max-w-none overflow-auto rounded-2xl bg-gray-950 p-4 text-white shadow-2xl backdrop:bg-black/80" onClose={() => opener.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === event.currentTarget) close(); }} onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); } }}>
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 id="gallery-title" className="text-lg font-semibold">KJO Portfolio</h3>
            <button type="button" aria-label="Close image viewer" onClick={close} className="rounded-full px-4 py-2 bg-white/15 hover:bg-white/25">✕</button>
          </div>
          <img src={images[selected]} alt={`KJO printing and advertising portfolio sample ${selected + 1}`} className="max-h-[68dvh] w-full object-contain rounded-lg" />
          <div className="flex items-center justify-between gap-3 mt-4">
            <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="rounded-lg px-4 py-2 bg-white/15 hover:bg-white/25">‹ Previous</button>
            <p aria-live="polite" className="text-sm text-gray-300">Image {selected + 1} of {images.length}</p>
            <button type="button" onClick={() => move(1)} aria-label="Next image" className="rounded-lg px-4 py-2 bg-white/15 hover:bg-white/25">Next ›</button>
          </div>
        </dialog>
      </div>
    </section>
  );
}

function PortfolioImage({ img, index, scrollY, onOpen }) {
  const imageY = useTransform(scrollY, [0, 500], [0, -20 - index * 5]);
  return (
    <motion.button
      type="button"
      aria-label={`View portfolio sample ${index + 1}`}
      onClick={event => onOpen(index, event)}
      className="relative block w-full overflow-hidden rounded-2xl cursor-zoom-in shadow-lg hover:shadow-2xl"
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      style={{ y: imageY }}
    >
      <img src={img} alt={`KJO printing and advertising portfolio sample ${index + 1}`} loading="lazy" decoding="async" className="w-full h-64 md:h-72 lg:h-80 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-20 transition-opacity pointer-events-none" />
    </motion.button>
  );
}
