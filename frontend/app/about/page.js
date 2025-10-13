"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200/30 rounded-full animate-pulseSlow"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-300/20 rounded-full animate-pulseSlow delay-2000"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">
          About Windwave Innovations
        </h1>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          <strong>Windwave Innovations Private Limited</strong> is a leading
          provider of industrial and commercial cooling solutions. We specialize
          in the sale, service, and complete setup of high-performance cooling
          systems tailored for modern industries and enterprises.
          <br /><br />
          Founded under the leadership of <strong>Kiran Yadav</strong>, our
          mission is to deliver sustainable, reliable, and energy-efficient
          cooling technology. With offices in Gurugram and a factory in Uttar
          Pradesh, we serve clients across India, combining innovation with
          decades of expertise.
        </p>
      </motion.div>

      {/* Mission, Vision, Promise */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {[
          {
            title: "Our Mission",
            desc: "To provide high-quality cooling solutions with maximum efficiency, durability, and sustainability.",
            color: "from-blue-400 to-blue-600",
          },
          {
            title: "Our Vision",
            desc: "To become the most trusted name in industrial cooling solutions, recognized for innovation and eco-friendly technology.",
            color: "from-green-400 to-green-600",
          },
          {
            title: "Our Promise",
            desc: "Consistent performance, reliability, and excellent service in every product and project we deliver.",
            color: "from-purple-400 to-purple-600",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`p-8 rounded-3xl shadow-xl bg-gradient-to-br ${item.color} text-white hover:scale-105 transform transition-all`}
          >
            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
            <p className="text-gray-100 text-base md:text-lg leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Company Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mt-20 max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-2xl text-center"
      >
        <h2 className="text-3xl font-extrabold text-blue-900 mb-6">
          Company Details
        </h2>
        <p className="text-gray-700 text-left md:text-lg space-y-2">
          <strong>Company Name:</strong> WINDWAVE INNOVATIONS PRIVATE LIMITED<br/>
          <strong>GST No:</strong> 09AAECW1344C1ZL<br/>
          <strong>Director:</strong> Kiran Yadav<br/>
          <strong>Services / Products Offered:</strong> Sale and service with complete setup<br/>
          <strong>Office Timings:</strong> MON TO SAT 10 AM TO 6 PM<br/>
          <strong>Official Email & Contact:</strong> 8920341400<br/>
          <strong>Office Address:</strong> Building No.2, Near Sona Marbel, Sohna Road, Bhondsi Near Maruti Kunj Mod Gurugram-122102 - Haryana<br/>
          <strong>Factory Address:</strong> Nasopur Maunath Bhanja Mau, District Mau, Uttar Pradesh Pin 225101
        </p>
      </motion.div>
    </section>
  );
}


