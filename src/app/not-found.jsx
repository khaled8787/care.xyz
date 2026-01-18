"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-[#0B132B] to-[#1C2541] px-6">
      <motion.div
        initial={{ scale: 0, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring", stiffness: 120 }}
        className="bg-[#1B1F3B] rounded-3xl shadow-2xl p-12 flex flex-col items-center text-center"
      >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-7xl font-bold text-white mb-6"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-white/80 text-lg mb-8"
        >
          Oops! The page you are looking for does not exist.
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.1, rotateZ: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href="/"
            className="px-8 py-3 bg-cyan-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            Go Back Home
          </Link>
        </motion.div>
      </motion.div>

      {/* Floating 3D Spheres */}
      <motion.div
        initial={{ x: -200, y: 100, scale: 0 }}
        animate={{ x: 50, y: 150, scale: 1 }}
        transition={{ repeat: Infinity, duration: 8, yoyo: Infinity }}
        className="absolute w-24 h-24 bg-cyan-400/30 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ x: 300, y: -100, scale: 0 }}
        animate={{ x: 200, y: 50, scale: 1 }}
        transition={{ repeat: Infinity, duration: 10, yoyo: Infinity }}
        className="absolute w-32 h-32 bg-pink-400/30 rounded-full blur-3xl"
      />
      <motion.div
        initial={{ x: -150, y: 300, scale: 0 }}
        animate={{ x: -50, y: 250, scale: 1 }}
        transition={{ repeat: Infinity, duration: 12, yoyo: Infinity }}
        className="absolute w-20 h-20 bg-purple-400/30 rounded-full blur-3xl"
      />
    </section>
  );
}
