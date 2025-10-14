"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="bg-slate-950">

      {/* Hero / Description Section */}
      <section className="py-20 px-6 text-center bg-gradient-to-br from-cyan-900 via-blue-900 to-slate-900 relative overflow-hidden">
        {/* Decorative background blur circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-white mb-4 drop-shadow-lg"
        >
          Explore Our Premium Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-slate-300 max-w-3xl mx-auto text-lg md:text-xl"
        >
          At <span className="font-semibold text-white">Windwave Innovations</span>, we offer a wide range of high-performance industrial and commercial cooling solutions. Browse through our products below and discover top-quality cooling systems designed for efficiency, durability, and innovation.
        </motion.p>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-center mb-12"
        >
          Our Products
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                href={`/products/${product.slug}`}
                className="block overflow-hidden rounded-3xl shadow-[0_0_30px_rgba(14,165,233,0.3)] hover:shadow-[0_0_40px_rgba(14,165,233,0.5)] transform hover:scale-105 transition-all bg-slate-800"
              >
                {/* Product Image */}
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-t-3xl"
                />
                {/* Product Name */}
                <div className="p-4 text-center">
                  <h3 className="text-lg md:text-xl font-semibold text-white drop-shadow-md">
                    {product.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All / CTA Button */}
        <div className="mt-16 text-center">
          <Link
            href="https://wa.me/918920341400"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all"
          >
            Contact Us for Orders
          </Link>
        </div>
      </section>
    </div>
  );
}

