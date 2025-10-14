"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex flex-col justify-center items-center text-center bg-gradient-to-br from-sky-950 via-sky-800 to-cyan-700 text-white overflow-hidden">
      {/* Animated gradient orbs for modern techy look */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl top-[-80px] left-[-80px] animate-pulse" />
        <div className="absolute w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl bottom-[-100px] right-[-100px] animate-pulse delay-1000" />
      </div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight"
      >
        Breathe the Future <br /> with {" "}
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-200">
          WindWave Innovation
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        className="text-slate-200 text-base sm:text-lg md:text-xl max-w-2xl mb-8"
      >
        Advanced cooling redefined merging <span className="text-cyan-300 font-semibold">innovation</span> with
        sustainability for industrial and smart environments.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
        className="flex gap-4 z-10"
      >
        <Link
          href="/products"
          className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-sky-950 font-semibold px-8 py-4 rounded-full text-lg shadow-lg hover:scale-105 hover:shadow-xl transition-all"
        >
          Explore Products <FiChevronRight className="text-xl" />
        </Link>

        <Link
          href="/contact"
          className="px-8 py-4 rounded-full border border-cyan-300 text-white text-lg font-semibold hover:bg-white/10 backdrop-blur-md transition-all"
        >
          Get in Touch
        </Link>
      </motion.div>

      {/* Tagline at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 text-slate-300 text-sm tracking-wide"
      >
        Engineered Airflow • Smart Cooling • Sustainable Power
      </motion.div>
    </section>
  );
}


