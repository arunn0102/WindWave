"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-28 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white text-center overflow-hidden">
      {/* Futuristic glowing background */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-white"
      >
        Looking for a Cutting-Edge Cooling Solution?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg sm:text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-slate-300"
      >
        Connect with us to explore advanced industrial and commercial cooling systems engineered for <span className="text-cyan-300 font-semibold">efficiency, power, and sustainability</span>.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <Link
          href="/contact"
          className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold px-12 py-5 rounded-full text-lg sm:text-xl shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:scale-105 hover:shadow-[0_0_35px_rgba(14,165,233,0.5)] transition-all"
        >
          Get in Touch
        </Link>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="mt-12 text-slate-400 text-sm tracking-wide"
      >
        WindWave Innovation Engineering Airflow Excellence
      </motion.p>
    </section>
  );
}
