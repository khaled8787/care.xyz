"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ServicesOverview({ services }) {
  const categories = ["Baby Care", "Elderly Care", "Sick Care"];
  const mainCategories = categories
    .map(cat => services.find(s => s.category === cat))
    .filter(Boolean);

  return (
    <section className="relative py-24 bg-[#050B1A]">
      <motion.div
        animate={{ x: [-50, 50, -50], y: [-30, 30, -30] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl top-0 left-1/3"
      />
      <motion.div
        animate={{ x: [30, -30, 30], y: [20, -20, 20] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl bottom-0 right-1/3"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold text-white mb-12"
        >
          Our <span className="text-cyan-400">Services</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mainCategories.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-black/40 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 transition transform"
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold text-white mb-2">
                {service.name}
              </h3>
              <p className="text-white/80 mb-4">{service.shortDescription}</p>
              <p className="text-cyan-400 font-semibold mb-4">
                ৳ {service.pricePerHour}/hr
              </p>
              <Link
                href={`/service/${service.id}`}
                className="inline-block px-6 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:scale-105 transition"
              >
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
