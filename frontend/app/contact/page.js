"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-blue-100">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-700 text-lg md:text-xl">
          Have questions or need a custom cooling solution? Fill out the form
          below, and our team will get back to you shortly.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white shadow-2xl rounded-3xl p-10 space-y-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border text-black border-gray-300 rounded-xl p-4 focus:outline-none focus:border-blue-600 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border text-black border-gray-300 rounded-xl p-4 focus:outline-none focus:border-blue-600 transition"
          />
          <textarea
            placeholder="Your Message"
            className="w-full text-black border border-gray-300 rounded-xl p-4 h-40 focus:outline-none focus:border-blue-600 transition resize-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-800 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
          >
            Send Message
          </button>
        </motion.form>

        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-96 rounded-3xl overflow-hidden shadow-2xl"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.558192024086!2d77.02100671502003!3d28.404445982486693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19db2f87f39f%3A0x9d4c0b8e43b9f9df!2sSohna%20Road%2C%20Bhondsi%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1702612789812!5m2!1sen!2sin"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            className="border-0"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>

      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
          Contact Details
        </h2>
        <p className="text-gray-700 mb-2">
          <strong>Phone:</strong> 8920341400
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Email:</strong> info@windwave.com
        </p>
        <p className="text-gray-700">
          <strong>Office:</strong> Building No.2, Near Sona Marbel, Sohna Road, Bhondsi, Gurugram, Haryana - 122102
        </p>
      </motion.div>
    </section>
  );
}


