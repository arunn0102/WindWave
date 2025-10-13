"use client";

import { products } from "@/data/products";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FeaturedProducts() {
  const featured = products.slice(0, 3); // top 3 products

  return (
    <section className="py-16 px-6 bg-gray-100 text-center relative">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-blue-900 mb-12"
      >
        Featured Products
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {featured.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="text-xl font-semibold text-blue-800 py-4">{product.name}</h3>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-12"
      >
        <Link
          href="/products"
          className="bg-blue-800 text-white px-8 py-3 rounded-full text-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
        >
          View All Products
        </Link>
      </motion.div>
    </section>
  );
}
