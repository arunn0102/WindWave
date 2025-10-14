"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative py-28 px-8 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white overflow-hidden">
      {/* Background glow circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-white drop-shadow-lg">
          Get in Touch
        </h1>
        <p className="text-slate-300 text-lg md:text-xl">
          Have questions or need a custom industrial cooling solution? Fill out the form below, and our team will respond promptly.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-slate-800/60 backdrop-blur-xl shadow-[0_0_40px_rgba(14,165,233,0.3)] rounded-3xl p-10 space-y-6"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-cyan-500/30 rounded-xl p-4 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-cyan-500/30 rounded-xl p-4 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border border-cyan-500/30 rounded-xl p-4 bg-slate-900 text-white placeholder-slate-400 h-40 focus:outline-none focus:border-cyan-400 transition resize-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 py-3 rounded-xl font-bold shadow-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all"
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
          className="h-96 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.2)] border border-cyan-500/20"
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
  className="mt-16 text-center max-w-3xl mx-auto space-y-6"
>
  <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
    Contact Details
  </h2>
  <p className="text-slate-300"><strong>Phone:</strong> 8920341400</p>
  <p className="text-slate-300"><strong>Email:</strong> info@windwave.com</p>
  <p className="text-slate-300">
    <strong>Office:</strong> Building No.2, Near Sona Marbel, Sohna Road, Bhondsi, Gurugram, Haryana - 122102
  </p>

  <a
    href="https://wa.me/918920341400"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-4 px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all"
  >
    Contact Us
  </a>
</motion.div>

    </section>
  );
}

