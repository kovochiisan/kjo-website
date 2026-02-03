import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import TestImage from "../assets/Test.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-0 bg-gradient-to-r from-blue-50 via-white to-blue-50 scroll-mt-24"
    >
      {/* About Intro */}
      <div className="max-w-5xl mx-auto text-center px-4 mb-20">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          About KJO Prints
        </motion.h2>
        <motion.p
          className="text-gray-700 text-lg md:text-xl leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          At KJO Prints and Advertising Solutions, we deliver top-quality printing
          and creative advertising solutions that help your business stand out.
          Based in Cebu City, our team ensures every project combines precision,
          creativity, and excellent customer service.
        </motion.p>
      </div>

      {/* Parallax Section */}
      <TextParallaxContent
        imgUrl={TestImage}
        subheading="Our Expertise"
        heading="Precision & Creativity"
        imgHeight="80vh"
      >
        <KJOContent />
      </TextParallaxContent>
    </section>
  );
}


const IMG_PADDING = 0; // full width

const TextParallaxContent = ({ imgUrl, subheading, heading, children, imgHeight }) => {
  return (
    <div style={{ padding: IMG_PADDING }}>
      {/* Container height ensures text scrolls first */}
      <div className="relative w-full" style={{ height: `calc(${imgHeight} + 300px)` }}>
        <StickyImage imgUrl={imgUrl} imgHeight={imgHeight} />
        <OverlayCopy heading={heading} subheading={subheading} />
      </div>
      {children}
    </div>
  );
};

const StickyImage = ({ imgUrl, imgHeight }) => {
  const targetRef = useRef(null);

  // Disable sticky effect on small screens
  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "start start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0rem", "1.5rem"]);

  return (
    <motion.div
      ref={targetRef}
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: imgHeight || "100vh",
        top: 0,
        scale,
        borderRadius,
        willChange: "transform, border-radius",
      }}
      className={`${isMobile ? "relative" : "sticky top-0"} z-0 w-full overflow-hidden`}
    >
      <motion.div
        className="absolute inset-0 bg-neutral-950/60"
        style={{ borderRadius }}
      />
    </motion.div>
  );
};

const OverlayCopy = ({ subheading, heading }) => {
  const ref = useRef(null);

  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Move text vertically: smaller movement on mobile
  const y = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -50 : -200]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="absolute left-0 top-0 w-full h-full flex flex-col items-center justify-center text-white px-4 md:px-0"
    >
      <p className="mb-2 text-center text-xl md:mb-4 md:text-3xl">{subheading}</p>
      <p className="text-center text-4xl md:text-7xl font-bold">{heading}</p>
    </motion.div>
  );
};


// Tailored content below image
const KJOContent = () => (
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 pt-12 md:grid-cols-12">
    <h2 className="col-span-1 text-3xl font-bold md:col-span-4">
      Delivering Quality That Stands Out
    </h2>
    <div className="col-span-1 md:col-span-8">
      <p className="mb-4 text-xl text-neutral-600 md:text-2xl">
        We create print materials and advertising campaigns that truly represent your brand.
        Every project is handled with care to ensure maximum impact.
      </p>
      <p className="mb-8 text-xl text-neutral-600 md:text-2xl">
        From business cards to banners and full marketing campaigns, our goal is to help
        your business grow while maintaining professionalism and style.
      </p>
    </div>
  </div>
);
