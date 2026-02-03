import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 bg-gradient-to-r from-blue-50 via-white to-blue-50 scroll-mt-24"
    >
      <div className="container mx-auto max-w-5xl">

        {/* About Section */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }} // Reset animation when out of view
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Us
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            KJO Prints and Advertising Solutions is a premier printing and business
            service company located in Cebu City, Philippines. We provide
            high-quality print materials and comprehensive advertising solutions
            to help your business stand out. Our team is dedicated to delivering
            creativity, precision, and excellent customer service in every project.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
