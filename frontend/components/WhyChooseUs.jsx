"use client";

import { FaWind, FaBolt, FaShieldAlt, FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <FaWind size={40} />,
      title: "High Air Flow",
      desc: "Advanced design for maximum cooling efficiency and airflow.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: <FaBolt size={40} />,
      title: "Energy Efficient",
      desc: "Our coolers deliver performance with minimal power consumption.",
      color: "from-yellow-400 to-yellow-600",
    },
    {
      icon: <FaShieldAlt size={40} />,
      title: "Durable Design",
      desc: "Built with high-quality materials for long-lasting performance.",
      color: "from-gray-400 to-gray-600",
    },
    {
      icon: <FaLeaf size={40} />,
      title: "Eco-Friendly",
      desc: "Environmentally conscious cooling technology with zero compromise.",
      color: "from-green-400 to-green-600",
    },
  ];

  return (
    <section className="relative py-20 px-6 bg-gradient-to-r from-blue-50 via-white to-blue-50 overflow-hidden text-center">
      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulseSlow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200/20 rounded-full translate-x-1/4 translate-y-1/4 animate-pulseSlow delay-2000"></div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-14"
      >
        Why Choose Us
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all cursor-pointer"
          >
            <div
              className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${reason.color} flex items-center justify-center text-white text-2xl shadow-md`}
            >
              {reason.icon}
            </div>
            <h3 className="text-xl font-semibold text-blue-800 mb-3">
              {reason.title}
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">{reason.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

