"use client";

import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-xl border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* Logo & Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg"
            >
              <Linkedin className="text-white" size={22} />
            </motion.div>
            <span className="text-xl font-bold text-white">
              Care<span className="text-cyan-400">.xyz</span>
            </span>
          </div>
          <p className="text-white/70">
            Trusted baby sitting & elderly care platform. Book services easily, securely, and reliably.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-2"
        >
          <h3 className="text-white font-semibold text-lg mb-2">Quick Links</h3>
          {["Home", "Service", "My Bookings"].map((item, i) => (
            <a
              key={i}
              href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
              className="text-white/70 hover:text-cyan-400 transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </motion.div>

        {/* Contact & Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4"
        >
          <h3 className="text-white font-semibold text-lg mb-2">Contact</h3>
          <p className="text-white/70">Email: support@care.xyz</p>
          <p className="text-white/70">Phone: +880 1234 567890</p>
          <div className="flex gap-4 mt-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-cyan-400 transition"
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <motion.div
        className="border-t border-white/10 text-center py-4 text-white/50 text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        &copy; {new Date().getFullYear()} Care.xyz. All Rights Reserved.
      </motion.div>
    </footer>
  );
}
