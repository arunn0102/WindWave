"use client";

import { FaWind, FaBolt, FaShieldAlt, FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <FaWind size={36} />,
      title: "Advanced Airflow Engineering",
      desc: "Experience high-velocity cooling powered by aerodynamically optimized fan design.",
      color: "from-cyan-400 to-blue-500",
    },
    {
      icon: <FaBolt size={36} />,
      title: "Next-Gen Energy Efficiency",
      desc: "Delivers unmatched cooling performance with intelligent energy optimization.",
      color: "from-yellow-400 to-amber-500",
    },
    {
      icon: <FaShieldAlt size={36} />,
      title: "Industrial-Grade Durability",
      desc: "Crafted with reinforced alloys and corrosion-resistant coating for longevity.",
      color: "from-slate-400 to-slate-600",
    },
    {
      icon: <FaLeaf size={36} />,
      title: "Eco-Conscious Innovation",
      desc: "Environmentally friendly technology that cools responsibly and sustainably.",
      color: "from-emerald-400 to-teal-500",
    },
  ];

  return (
    <section className="relative py-24 px-8 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden">
      {/* Animated background lights */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-0 w-96 h-96 bg-cyan-500/10 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-400/10 blur-3xl animate-pulse delay-700"></div>
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-white"
      >
        Why Choose WindWave
      </motion.h2>

      {/* Reason Cards */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.7 }}
            whileHover={{ scale: 1.05 }}
            className="relative group p-8 rounded-3xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-[0_0_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_50px_rgba(14,165,233,0.3)] transition-all duration-300"
          >
            {/* Glow effect */}
           {/* <div
  className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-500 bg-gradient-to-br ${reason.color} blur-xl`}
></div> */}


            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div
                className={`w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-r ${reason.color} text-white shadow-lg`}
              >
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold text-cyan-200 group-hover:text-white transition-colors">
                {reason.title}
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {reason.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative mt-16 text-center text-slate-400 uppercase tracking-wider text-sm"
      >
        Power. Precision. Performance. The WindWave Standard.
      </motion.p>
    </section>
  );
}


