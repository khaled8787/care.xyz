"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Rahim Uddin",
    role: "Parent",
    text: "Care.xyz helped me find a reliable babysitter for my child. The service is trustworthy and easy to book!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Fatima Khatun",
    role: "Elderly Care Receiver",
    text: "I hired a caretaker for my grandmother. The platform made it simple and safe. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
  {
    id: 3,
    name: "Shuvo Ahmed",
    role: "Parent",
    text: "Booking a babysitter was quick and the caretaker was very professional. Love this platform!",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-[#0B132B]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
          What Our Users Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#1B1F3B] rounded-xl p-6 flex flex-col items-center text-center shadow-lg hover:scale-105 transition-transform"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
              <p className="text-white/80 mb-4">{t.text}</p>
              <h3 className="text-white font-semibold">{t.name}</h3>
              <span className="text-cyan-400 text-sm">{t.role}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
