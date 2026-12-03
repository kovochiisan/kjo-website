import { useRef, useState } from "react";
import { groups, filterServices } from "../data/services.js";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

export default function Services({ onQuote }) {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const results = filterServices(group, query);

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

        <p className="text-gray-600 mb-6 -mt-6">Explore our service categories and prepare a quotation request. Final specifications and pricing require confirmation from KJO.</p>
        <div className="flex flex-wrap justify-center gap-2 mb-5">
          {groups.map(item => <button key={item.id} type="button" onClick={() => setGroup(item.id)} aria-pressed={group === item.id} className={`rounded-full px-4 py-2 border font-medium text-sm ${group === item.id ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-700 border-gray-300 hover:border-indigo-500"}`}>{item.label}</button>)}
        </div>
        <div className="flex items-center justify-center gap-3 mb-5 flex-wrap">
          <input type="search" aria-label="Search services" placeholder="Search printing, signage, design…" value={query} onChange={event => setQuery(event.target.value)} className="w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-3" />
          <p role="status" className="text-sm text-gray-600">{results.length} {results.length === 1 ? "service" : "services"}</p>
        </div>
        {results.length === 0 && <p className="text-gray-700 py-8">No matching services. <button type="button" className="text-indigo-700 underline" onClick={() => { setQuery(""); setGroup("all"); }}>Clear filters</button></p>}
        {/* Services Grid with Tilt */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 place-items-center">
          {results.map(service => (
            <TiltCard key={service.id} service={service} onQuote={onQuote} />
          ))}
        </div>
      </div>
    </section>
  );
}

// TiltCard strictly following your Example
const TiltCard = ({ service, onQuote }) => {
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
      className="relative min-h-80 h-full w-full max-w-64 rounded-xl bg-gradient-to-br from-indigo-300 to-violet-300"
    >
      <div
        style={{
          transform: "translateZ(50px)",
          transformStyle: "preserve-3d",
        }}
        className="relative m-4 flex min-h-72 flex-col justify-center rounded-xl bg-white shadow-lg p-4"
      >
        <p
          style={{
            transform: "translateZ(25px)",
          }}
          className="text-center text-lg font-semibold"
        >
          {service.title}
        </p>
        <p
          style={{
            transform: "translateZ(15px)",
          }}
          className="text-center text-sm text-gray-600 mt-2"
        >
          {service.description}
        </p>
        <button type="button" onClick={() => onQuote(service.id)} className="mt-5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700" style={{ transform: "translateZ(20px)" }}>Request Quote</button>
      </div>
    </motion.div>
  );
};
