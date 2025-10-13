"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="bg-gray-50">

      {/* Hero / Description Section */}
      <section className="py-16 px-6 text-center bg-gradient-to-r from-blue-100 to-blue-200">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4"
        >
          Explore Our Premium Products
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-700 max-w-3xl mx-auto text-lg md:text-xl"
        >
          At <span className="font-semibold">Windwave Innovations</span>, we offer a wide range of high-performance industrial and commercial cooling solutions. Browse through our products below and discover top-quality cooling systems designed for efficiency, durability, and innovation.
        </motion.p>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-blue-900 text-center mb-12"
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
                className="block overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all bg-white"
              >
                {/* Product Image */}
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-60 object-cover rounded-t-2xl"
                />
                {/* Product Name */}
                <div className="p-4 text-center">
                  <h3 className="text-lg md:text-xl font-semibold text-blue-800">
                    {product.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All / CTA Button */}
        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-block bg-blue-800 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all"
          >
            Contact Us for Orders
          </Link>
        </div>
      </section>
    </div>
  );
}


