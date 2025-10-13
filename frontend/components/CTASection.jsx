"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-24 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-center overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-white/20 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulseSlow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/4 translate-y-1/4 animate-pulseSlow delay-2000"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-white to-yellow-400"
      >
        Need a Cooling Solution?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
      >
        Contact us today to discuss your industrial or commercial cooling needs and get tailored solutions for your workspace.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <Link
          href="/contact"
          className="bg-white text-blue-800 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 hover:scale-105 transition-all shadow-lg hover:shadow-xl"
        >
          Get in Touch
        </Link>
      </motion.div>
    </section>
  );
}
