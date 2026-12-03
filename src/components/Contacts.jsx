import React, { useState } from "react";
import { motion } from "framer-motion";
import { HiLocationMarker } from "react-icons/hi";
import logo from "../assets/Logo.jpg";

export default function Contact() {
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setCopyStatus("Please complete all fields.");
      return;
    }
    setDraft(["Name: " + formData.name.trim(), "Email: " + formData.email.trim(), "", formData.message.trim()].join("\n"));
    setCopyStatus("Draft ready. Nothing has been sent.");
  };

  const copyDraft = async () => {
    try { await navigator.clipboard.writeText(draft); setCopyStatus("Draft copied. Paste it into a message on the Facebook page."); }
    catch { setCopyStatus("Copy unavailable. Select and copy the draft manually."); }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-gray-100 scroll-mt-24">
      <div className="container mx-auto max-w-7xl">

        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 text-gray-800 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          KJO Prints and Advertising Solutions
        </motion.h2>

        {/* Main container with space between columns */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-x-32 w-full">

          {/* LEFT COLUMN: Google Map */}
          <motion.div
            className="flex-1 w-full h-96 lg:h-auto rounded-lg overflow-hidden shadow-md"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <iframe
              title="KJO Prints & Advertising Solutions"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d383.92308241900663!2d123.91295931486195!3d10.306955102735864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33a9996f2cd991bb%3A0x2ad66f0100994937!2sKJO%20PRINTS%20AND%20ADVERTISING%20SOLUTIONS!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph&t=k"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
            ></iframe>
          </motion.div>

          {/* RIGHT COLUMN: Details + Logo + Form */}
          <div className="flex-1 flex flex-col gap-6 max-w-md">

            {/* Small details + Logo (side by side) */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-2 text-gray-700 text-sm flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <HiLocationMarker aria-hidden="true" className="text-blue-600 w-5 h-5 shrink-0" />
                  <span>Cebu City, Philippines</span>
                </div>
                <a className="text-blue-700 underline" href="https://www.facebook.com/kjoprintsandadvertisingsolutions" target="_blank" rel="noopener noreferrer">Contact via Facebook</a>
                <p className="text-xs">Frontend prototype. Phone, email and street address require business confirmation.</p>
              </div>

              {/* Logo on the right of details */}
              <img
                src={logo}
                alt="KJO Logo"
                loading="lazy"
                decoding="async"
                className="w-24 h-24 shrink-0 object-cover rounded-full border-4 border-blue-600 shadow-lg"
              />
            </div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 mt-2 h-full"
            >
              <p className="text-sm text-gray-600">Prepare an inquiry draft locally. This prototype does not send messages or store submissions.</p>
              <motion.input
                aria-label="Your name"
                autoComplete="name"
                required
                maxLength={120}
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="border-b-2 border-gray-400 bg-transparent px-4 py-2 focus:outline-none focus:border-blue-600 transition placeholder-gray-500"
              />
              <motion.input
                aria-label="Your email"
                autoComplete="email"
                required
                maxLength={254}
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="border-b-2 border-gray-400 bg-transparent px-4 py-2 focus:outline-none focus:border-blue-600 transition placeholder-gray-500"
              />
              <motion.textarea
                aria-label="Your message"
                required
                maxLength={3000}
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className="border-b-2 border-gray-400 bg-transparent px-4 py-2 focus:outline-none focus:border-blue-600 transition placeholder-gray-500 resize-none flex-grow"
              />
              <motion.button
                type="submit"
                className="bg-blue-600 text-white font-semibold rounded-lg px-6 py-2 hover:bg-blue-700 transition transform hover:scale-105 mt-auto"
              >
                Prepare Inquiry
              </motion.button>
            </motion.form>
            <p role="status" className="text-sm text-gray-700">{copyStatus}</p>
            {draft && (
              <div className="flex flex-col gap-3">
                <textarea aria-label="Prepared inquiry draft" readOnly value={draft} rows={5} className="w-full rounded border border-gray-400 p-3 text-sm" />
                <button type="button" onClick={copyDraft} className="rounded bg-blue-600 px-4 py-2 text-white">Copy Inquiry</button>
                <a className="text-blue-700 underline" href="https://www.facebook.com/kjoprintsandadvertisingsolutions" target="_blank" rel="noopener noreferrer">Open Facebook to send manually</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
