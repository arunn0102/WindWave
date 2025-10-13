"use client";

import { products } from "@/data/products";
import { useParams } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import { motion } from "framer-motion";
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";

export default function ProductDetailPage() {
  const params = useParams();
  const { slug } = params;
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="text-center py-20 text-red-600 text-xl font-semibold">
        Product not found!
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen px-4 md:px-10 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden relative"
      >
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="absolute top-4 left-4 z-50 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-md transition-all"
        >
          ← Back
        </button>

        {/* Main Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Thumbs]}
          navigation
          pagination={{ clickable: true }}
          thumbs={{ swiper: thumbsSwiper }}
          spaceBetween={10}
          slidesPerView={1}
          className="bg-gray-100"
        >
          {product.images.map((img, index) => (
            <SwiperSlide key={index}>
              <motion.img
                src={img}
                alt={`${product.name} image ${index + 1}`}
                className="w-full h-80 md:h-96 object-cover rounded-lg cursor-zoom-in"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbnail Swiper */}
        {product.images.length > 1 && (
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={10}
            slidesPerView={Math.min(product.images.length, 4)}
            freeMode={true}
            watchSlidesProgress
            className="mt-4 px-6"
          >
            {product.images.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  alt={`thumb-${index}`}
                  className="h-20 w-full object-cover rounded-lg border-2 border-gray-200 hover:border-blue-500 cursor-pointer transition-all"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        {/* Product Info */}
        <div className="p-6 md:p-10 text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-2"
          >
            {product.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl font-bold text-green-700 mb-4"
          >
            {product.price}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-700 mb-6 text-sm md:text-base"
          >
            {product.description}
          </motion.p>

          {/* Features */}
          {product.features?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-6"
            >
              <h2 className="text-xl md:text-2xl font-semibold mb-2 text-blue-800">
                Features:
              </h2>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {product.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Variants Table */}
          {product.variants?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="overflow-x-auto"
            >
              <h2 className="text-xl md:text-2xl font-semibold mb-2 text-blue-800">
                Variants:
              </h2>
              <table className="w-full border border-gray-300 rounded-lg text-sm md:text-base">
                <thead className="bg-blue-100 text-blue-900">
                  <tr>
                    <th className="px-3 py-2 border">Discharge</th>
                    <th className="px-3 py-2 border">Model Code</th>
                    <th className="px-3 py-2 border">Weight</th>
                    <th className="px-3 py-2 border">Dimensions (mm)</th>
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v, i) => (
                    <tr key={i} className="border-t hover:bg-blue-50 transition">
                      <td className="px-3 py-2 border">{v.discharge}</td>
                      <td className="px-3 py-2 border">{v.model_code}</td>
                      <td className="px-3 py-2 border">{v.weight}</td>
                      <td className="px-3 py-2 border">{v.dimension_mm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

