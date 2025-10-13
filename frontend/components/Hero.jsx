"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 overflow-hidden">
      {/* Background subtle circles for depth */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute bg-white/10 rounded-full w-72 h-72 top-[-50px] left-[-50px] animate-pulseSlow"></div>
        <div className="absolute bg-white/10 rounded-full w-96 h-96 bottom-[-80px] right-[-80px] animate-pulseSlow delay-2000"></div>
      </div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-lg"
      >
        Cooling the Nation <br /> with <span className="text-yellow-300">Quality & Power</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="relative text-gray-100 text-base sm:text-lg md:text-xl mb-6 max-w-3xl drop-shadow-md"
      >
        Industrial & Commercial Cooling Solutions by{" "}
        <span className="font-semibold text-white">Amresh Yadav Cooler Company</span>
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="relative z-10"
      >
        <Link
          href="/products"
          className="bg-yellow-400 text-blue-900 font-semibold px-8 py-4 rounded-full text-lg sm:text-xl shadow-lg hover:shadow-xl hover:bg-yellow-300 transition-all transform hover:-translate-y-1"
        >
          Explore Products
        </Link>
      </motion.div>
    </section>
  );
}


