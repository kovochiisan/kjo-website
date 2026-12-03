import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

export default function Services() {
  const services = [
    "Digital & Offset Printing",
    "Business Cards, Flyers, Posters",
    "Signages & Advertising Materials",
    "Custom Print Solutions",
    "Graphic Design Support",
    "Branding & Marketing Consultation",
    "Packaging & Product Labels",
    "Event & Promotional Materials",
  ];

  return (
    <section
      id="services"
      className="py-20 bg-gray-100 px-4 scroll-mt-24"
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
          Our Services
        </motion.h2>

        {/* Services Grid with Tilt */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 place-items-center">
          {services.map((service, idx) => (
            <TiltCard key={idx} title={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

// TiltCard strictly following your Example
const TiltCard = ({ title }) => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x);
  const ySpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e) => {
    if (!ref.current || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
    const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

    const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
    const rY = mouseX / width - HALF_ROTATION_RANGE;

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform,
      }}
      className="relative h-80 w-full max-w-64 rounded-xl bg-gradient-to-br from-indigo-300 to-violet-300"
    >
      <div
        style={{
          transform: "translateZ(50px)",
          transformStyle: "preserve-3d",
        }}
        className="absolute inset-4 grid place-content-center rounded-xl bg-white shadow-lg p-4"
      >
        <p
          style={{
            transform: "translateZ(25px)",
          }}
          className="text-center text-lg font-semibold"
        >
          {title}
        </p>
        <p
          style={{
            transform: "translateZ(15px)",
          }}
          className="text-center text-sm text-gray-600 mt-2"
        >
          {`We provide top-quality ${title.toLowerCase()} tailored to your needs.`}
        </p>
      </div>
    </motion.div>
  );
};
