"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative py-24 px-8 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white overflow-hidden">
      {/* Futuristic glowing orbs */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-[550px] h-[550px] bg-blue-400/10 rounded-full blur-3xl translate-x-1/4 translate-y-1/4 animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-5xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 p-12 rounded-3xl shadow-[0_0_40px_rgba(14,165,233,0.2)]"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-300 to-white">
          Redefining the Future of Cooling
        </h2>

        <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
          <span className="font-semibold text-cyan-300">WindWave Innovation</span> stands at the intersection of technology and sustainability — pioneering next-generation cooling systems built for <span className="text-blue-300 font-semibold">precision, performance, and power efficiency</span>. Our mission is to design climate-smart solutions that optimize airflow and energy consumption across industries.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-sky-900/40 to-cyan-900/40 border border-cyan-700/30 shadow-lg"
          >
            <h3 className="text-xl font-bold text-cyan-300 mb-2">Innovation First</h3>
            <p className="text-slate-400 text-sm">Cutting-edge R&D drives our cooling technologies forward — built to outperform, outlast, and outsmart.</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-sky-900/40 to-cyan-900/40 border border-cyan-700/30 shadow-lg"
          >
            <h3 className="text-xl font-bold text-cyan-300 mb-2">Sustainability</h3>
            <p className="text-slate-400 text-sm">Every design minimizes energy use and carbon footprint — ensuring performance with responsibility.</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-sky-900/40 to-cyan-900/40 border border-cyan-700/30 shadow-lg"
          >
            <h3 className="text-xl font-bold text-cyan-300 mb-2">Global Reliability</h3>
            <p className="text-slate-400 text-sm">Trusted by industries worldwide — delivering cooling excellence that withstands time and temperature.</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-400 text-sm uppercase tracking-widest">
            Empowering industries with intelligent airflow — since 2025
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
