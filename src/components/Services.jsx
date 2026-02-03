import React from "react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Digital & Offset Printing",
      description:
        "High-quality digital and offset printing for brochures, flyers, and more, ensuring your brand stands out.",
    },
    {
      title: "Business Cards, Flyers, Posters",
      description:
        "Custom-designed business cards, flyers, and posters that leave a lasting impression on clients and partners.",
    },
    {
      title: "Signages & Advertising Materials",
      description:
        "Eye-catching signages, banners, and marketing materials to promote your business effectively.",
    },
    {
      title: "Custom Print Solutions",
      description:
        "Tailor-made print solutions for special projects, including invitations, packaging, and corporate materials.",
    },
    {
      title: "Graphic Design Support",
      description:
        "Professional graphic design assistance to bring your ideas to life and enhance your marketing campaigns.",
    },
    {
      title: "Branding & Marketing Consultation",
      description:
        "Expert guidance to strengthen your brand identity and optimize advertising strategies for your business.",
    },
    {
      title: "Packaging & Product Labels",
      description:
        "Creative packaging and product label designs that highlight your products and attract customers.",
    },
    {
      title: "Event & Promotional Materials",
      description:
        "Custom banners, giveaways, and promotional materials designed to make your events memorable and engaging.",
    },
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

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              className="bg-white shadow-xl rounded-2xl p-8 min-h-[150px] hover:shadow-2xl transition cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-600">{service.title}</h3>
              <p className="text-gray-700 text-base">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
