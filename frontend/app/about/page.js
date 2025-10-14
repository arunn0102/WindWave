"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative py-28 px-8 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white overflow-hidden">
      {/* Futuristic background glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-5xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-white">
          About WindWave Innovations
        </h1>
        <p className="text-slate-300 text-lg md:text-xl leading-relaxed">
          <strong>WindWave Innovations Private Limited</strong> is a premier provider of industrial and commercial cooling systems. We specialize in designing, selling, and servicing high-performance cooling solutions tailored for modern industries and enterprises.
          <br /><br />
          Founded under the vision of <strong>Kiran Yadav</strong>, our mission is to deliver sustainable, reliable, and energy-efficient technology. With offices in Gurugram and a factory in Uttar Pradesh, we serve clients across India, combining innovation with decades of expertise.
        </p>
      </motion.div>

      {/* Mission, Vision, Promise */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {[
          {
            title: "Our Mission",
            desc: "Delivering high-quality, energy-efficient cooling solutions with maximum durability and performance.",
            color: "from-cyan-500 to-blue-500",
          },
          {
            title: "Our Vision",
            desc: "To be the most trusted and innovative industrial cooling brand, recognized for eco-friendly technology.",
            color: "from-green-400 to-teal-500",
          },
          {
            title: "Our Promise",
            desc: "Consistent performance, reliability, and exceptional service in every project we undertake.",
            color: "from-purple-500 to-pink-500",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className={`p-8 rounded-3xl shadow-[0_0_30px_rgba(14,165,233,0.2)] bg-gradient-to-br ${item.color} text-white hover:scale-105 transform transition-all duration-300`}
          >
            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
            <p className="text-slate-200 text-base md:text-lg leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Company Details */}
      <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8, delay: 0.8 }}
  className="relative mt-24 max-w-5xl mx-auto p-12 rounded-3xl bg-gradient-to-br from-slate-800/30 to-slate-900/40 backdrop-blur-xl border border-cyan-500/20 shadow-[0_0_60px_rgba(14,165,233,0.25)] overflow-hidden"
>
  {/* Decorative glow circles */}
  <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse delay-700"></div>

  {/* Heading */}
  <h2 className="relative text-3xl md:text-4xl lg:text-5xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-white drop-shadow-lg">
    Company Details
  </h2>

  {/* Details */}
  <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-200 text-left md:text-lg">
    <div className="space-y-2">
      <p><span className="font-semibold text-cyan-400">Company Name:</span> WINDWAVE INNOVATIONS PRIVATE LIMITED</p>
      <p><span className="font-semibold text-cyan-400">GST No:</span> 09AAECW1344C1ZL</p>
      <p><span className="font-semibold text-cyan-400">Director:</span> Kiran Yadav</p>
      <p><span className="font-semibold text-cyan-400">Services / Products Offered:</span> Sale, service, and complete setup</p>
    </div>
    <div className="space-y-2">
      <p><span className="font-semibold text-cyan-400">Office Timings:</span> MON TO SAT 10 AM TO 6 PM</p>
      <p><span className="font-semibold text-cyan-400">Official Email & Contact:</span> 8920341400</p>
      <p><span className="font-semibold text-cyan-400">Office Address:</span> Building No.2, Near Sona Marbel, Sohna Road, Bhondsi Near Maruti Kunj Mod Gurugram-122102 - Haryana</p>
      <p><span className="font-semibold text-cyan-400">Factory Address:</span> Nasopur Maunath Bhanja Mau, District Mau, Uttar Pradesh Pin 225101</p>
    </div>
  </div>

  {/* Glow underline effect */}
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-cyan-400 via-blue-400 to-white rounded-full shadow-lg animate-pulse"></div>
</motion.div>

    </section>
  );
}


