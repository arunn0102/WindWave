"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules"; // <-- Correct
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 text-center hover:shadow-xl transition-all">
      
      {/* Swiper Carousel */}
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={10}
        slidesPerView={1}
        className="mb-4"
      >
        {product.images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={`${product.name} image ${index + 1}`}
              className="h-48 w-full object-cover rounded-lg"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <h2 className="text-xl font-semibold text-blue-800">{product.name}</h2>
      <p className="text-gray-600 text-sm mb-2">{product.description}</p>
      <p className="text-lg font-bold text-green-700">{product.price}</p>

      {product.features && (
        <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
          {product.features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
      )}
    </div>
  );
}



