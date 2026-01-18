"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function ServicePage() {
  const [services, setServices] = useState([]);
  const router = useRouter();

  useEffect(() => {
    // Fetch from public JSON file
    fetch("/data/services.json")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error(err));
  }, []);

  const handleBook = (id) => {
    router.push(`/booking/${id}`);
  };

  const handleViewDetails = (id) => {
    router.push(`/service/${id}`);
  };

  return (
    <section className="mt-8 min-h-screen py-16 bg-gradient-to-tr from-[#0B132B] to-[#1C2541]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Our Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#1B1F3B] rounded-xl shadow-xl p-4 flex flex-col items-center text-center cursor-pointer hover:scale-105 hover:shadow-2xl transition-transform relative"
            >
              <motion.img
                src={service.image}
                alt={service.name}
                className="w-full h-48 object-cover rounded-xl mb-4"
                whileHover={{ scale: 1.05, rotateX: 5 }}
              />
              <h3 className="text-white font-semibold text-xl mb-2">{service.name}</h3>
              <p className="text-white/80 mb-4">{service.shortDescription}</p>
              <p className="text-cyan-400 font-bold mb-4">${service.pricePerHour}</p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => handleBook(service.id)}
                  className="bg-cyan-500 text-white px-4 py-2 rounded hover:scale-105 transition"
                >
                  Book Service
                </button>

                <button
                  onClick={() => handleViewDetails(service.id)}
                  className="bg-white text-[#1B1F3B] px-4 py-2 rounded hover:scale-105 transition"
                >
                  View Details
                </button>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
