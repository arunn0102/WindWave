"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-r from-blue-100 via-white to-blue-100 overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulseSlow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/20 rounded-full translate-x-1/4 translate-y-1/4 animate-pulseSlow delay-2000"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-xl"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-800 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
          About Our Company
        </h2>

        <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
          <strong>WINDWAVE INNOVATIONS PRIVATE LIMITED</strong> is a leading manufacturer
          and supplier of industrial and commercial cooling systems. With a legacy
          of innovation and trust, we design high-performance air cooling
          solutions that deliver <span className="text-blue-600 font-semibold">power, durability, and energy efficiency</span> for every environment.
        </p>
      </motion.div>
    </section>
  );
}
