"use client";

import { products } from "@/data/products";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FeaturedProducts() {
  const featured = products.slice(0, 3);

  return (
    <section className="relative py-24 px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-sky-950 text-white overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl top-[-100px] left-[-100px] animate-pulse" />
        <div className="absolute w-[700px] h-[700px] bg-blue-400/10 rounded-full blur-3xl bottom-[-120px] right-[-120px] animate-pulse delay-1000" />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-300"
      >
        Our Flagship Cooling Systems
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {featured.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
            className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.15)] hover:shadow-[0_0_60px_rgba(14,165,233,0.3)] transition-all backdrop-blur-md"
          >
            <div className="overflow-hidden relative">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent opacity-80" />
            </div>

            <div className="absolute top-4 left-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 font-bold px-4 py-1 rounded-full text-sm">
              Featured
            </div>

            <div className="p-6 text-left">
              <h3 className="text-2xl font-semibold text-cyan-300 mb-3 group-hover:text-white transition-colors">
                {product.name}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                {product.description || "Next-gen cooling solution engineered for smart performance and durability."}
              </p>

<div className="flex justify-center mt-4">
  <Link
    href={`/products/${product.slug}`}
    className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-semibold hover:scale-105 transition-transform shadow-lg"
  >
    View Details
  </Link>
</div>

            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        className="mt-16 text-center"
      >
        <Link
          href="/products"
          className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-sky-950 font-bold px-10 py-4 rounded-full text-lg shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all"
        >
          Explore All Products
        </Link>
      </motion.div>
    </section>
  );
}